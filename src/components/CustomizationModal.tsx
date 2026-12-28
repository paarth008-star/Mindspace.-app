import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AccessoryId,
  DecorationId,
  accessoryOptions,
  decorationOptions,
} from '../data/progression';
import { useAppState } from '../state/AppState';
import { cardShadow, colors, radii, spacing } from '../theme';

type CustomizationMode = 'accessory' | 'decoration';

type CustomizationModalProps = {
  mode: CustomizationMode | null;
  onClose: () => void;
};

type Option = {
  id: string;
  name: string;
  level: number;
};

export function CustomizationModal({ mode, onClose }: CustomizationModalProps) {
  const {
    companionLevel,
    selectedAccessory,
    selectedDecoration,
    setSelectedAccessory,
    setSelectedDecoration,
  } = useAppState();

  if (!mode) {
    return null;
  }

  const options: readonly Option[] = mode === 'accessory' ? accessoryOptions : decorationOptions;
  const selected = mode === 'accessory' ? selectedAccessory : selectedDecoration;

  function selectOption(id: string) {
    if (mode === 'accessory') {
      setSelectedAccessory(id as AccessoryId);
    } else {
      setSelectedDecoration(id as DecorationId);
    }
  }

  return (
    <Modal animationType="fade" onRequestClose={onClose} transparent visible>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View style={styles.headerCopy}>
              <Text style={styles.title}>
                {mode === 'accessory' ? 'Pip’s accessories' : 'Universe decorations'}
              </Text>
              <Text style={styles.subtitle}>Pip is level {companionLevel}.</Text>
            </View>
            <Pressable
              accessibilityLabel="Close customization"
              accessibilityRole="button"
              onPress={onClose}
              testID="close-customization"
            >
              <Ionicons name="close-circle-outline" size={30} color={colors.muted} />
            </Pressable>
          </View>

          <View style={styles.options}>
            {options.map((option) => {
              const unlocked = companionLevel >= option.level;
              const isSelected = selected === option.id;
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ disabled: !unlocked, selected: isSelected }}
                  disabled={!unlocked}
                  key={option.id}
                  onPress={() => selectOption(option.id)}
                  style={[
                    styles.option,
                    isSelected && styles.optionSelected,
                    !unlocked && styles.optionLocked,
                  ]}
                  testID={`customization-${option.id}`}
                >
                  <View style={styles.optionCopy}>
                    <Text style={styles.optionName}>{option.name}</Text>
                    <Text style={styles.optionLevel}>
                      {unlocked ? 'Unlocked' : `Unlocks at level ${option.level}`}
                    </Text>
                  </View>
                  <Ionicons
                    name={isSelected ? 'checkmark-circle' : unlocked ? 'ellipse-outline' : 'lock-closed-outline'}
                    size={24}
                    color={isSelected ? colors.primary : colors.muted}
                  />
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(41, 38, 56, 0.35)',
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    padding: spacing.xl,
    ...cardShadow,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  headerCopy: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 13,
    marginTop: spacing.xs,
  },
  options: {
    gap: spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  optionLocked: {
    opacity: 0.55,
  },
  optionCopy: {
    flex: 1,
  },
  optionName: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  optionLevel: {
    color: colors.muted,
    fontSize: 12,
    marginTop: spacing.xs,
  },
});
