package app.mindspace.usagestats

import android.app.AppOpsManager
import android.app.usage.UsageEvents
import android.app.usage.UsageStatsManager
import android.content.Context
import android.content.Intent
import android.os.Process
import android.provider.Settings
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.util.Calendar

class UsageStatsModule : Module() {
  private data class UsageAggregate(
    var totalTimeInMs: Long = 0,
    var lastTimeUsed: Long = 0,
    var launchCount: Int = 0,
  )

  override fun definition() = ModuleDefinition {
    Name("UsageStats")

    Constant("isSupported") { true }

    AsyncFunction("hasUsageAccess") {
      hasUsageAccess()
    }

    AsyncFunction("openUsageAccessSettings") {
      openUsageAccessSettings()
    }

    AsyncFunction("getTodayUsage") {
      getTodayUsage()
    }
  }

  private val context: Context
    get() = appContext.reactContext
      ?: throw IllegalStateException("UsageStats requires a React context")

  private val usageStatsManager: UsageStatsManager
    get() = context.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager

  private fun hasUsageAccess(): Boolean {
    val appOps = context.getSystemService(Context.APP_OPS_SERVICE) as AppOpsManager
    return appOps.noteOpNoThrow(
      AppOpsManager.OPSTR_GET_USAGE_STATS,
      Process.myUid(),
      context.packageName,
    ) == AppOpsManager.MODE_ALLOWED
  }

  private fun openUsageAccessSettings(): Boolean {
    val intent = Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)
    val activity = appContext.currentActivity
    if (activity != null) {
      activity.startActivity(intent)
    } else {
      intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
      context.startActivity(intent)
    }
    return true
  }

  private fun getTodayUsage(): List<Map<String, Any>> {
    val calendar = Calendar.getInstance().apply {
      set(Calendar.HOUR_OF_DAY, 0)
      set(Calendar.MINUTE, 0)
      set(Calendar.SECOND, 0)
      set(Calendar.MILLISECOND, 0)
    }
    val startTime = calendar.timeInMillis
    val endTime = System.currentTimeMillis()
    val stats = usageStatsManager.queryUsageStats(
      UsageStatsManager.INTERVAL_DAILY,
      startTime,
      endTime,
    )
    val aggregates = mutableMapOf<String, UsageAggregate>()

    stats.forEach { stat ->
      val aggregate = aggregates.getOrPut(stat.packageName) { UsageAggregate() }
      aggregate.totalTimeInMs += stat.totalTimeInMs
      aggregate.lastTimeUsed = maxOf(aggregate.lastTimeUsed, stat.lastTimeUsed)
    }

    val events = usageStatsManager.queryEvents(startTime, endTime)
    val event = UsageEvents.Event()
    while (events.hasNextEvent()) {
      events.getNextEvent(event)
      if (event.eventType == UsageEvents.Event.MOVE_TO_FOREGROUND) {
        val aggregate = aggregates.getOrPut(event.packageName) { UsageAggregate() }
        aggregate.launchCount += 1
        aggregate.lastTimeUsed = maxOf(aggregate.lastTimeUsed, event.timeStamp)
      }
    }

    return aggregates
      .filter { (_, aggregate) -> aggregate.totalTimeInMs > 0 || aggregate.launchCount > 0 }
      .map { (packageName, aggregate) ->
        val label = try {
          val applicationInfo = context.packageManager.getApplicationInfo(packageName, 0)
          context.packageManager.getApplicationLabel(applicationInfo).toString()
        } catch (_: Exception) {
          packageName
        }
        mapOf(
          "packageName" to packageName,
          "label" to label,
          "totalTimeInMs" to aggregate.totalTimeInMs,
          "lastTimeUsed" to aggregate.lastTimeUsed,
          "launchCount" to aggregate.launchCount,
        )
      }
      .sortedByDescending { (_, aggregate) -> aggregate.totalTimeInMs }
  }
}
