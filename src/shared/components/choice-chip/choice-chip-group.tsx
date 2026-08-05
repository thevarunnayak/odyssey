import React from 'react';
import { View } from 'react-native';

import { ChoiceChip } from './choice-chip';
import { styles } from './choice-chip.styles';
import type { ChoiceChipGroupProps } from './choice-chip.types';

export function ChoiceChipGroup({
  options,
  selectedValues,
  onChange,
  mode = 'multi',
  maxSelection,
  disabled = false,
  showCheckmark = false,
  onMaxLimitExceeded,
  style,
}: ChoiceChipGroupProps): React.ReactElement {
  const handleSelect = (id: string) => {
    if (disabled) return;

    if (mode === 'single') {
      onChange([id]);
      return;
    }

    const isSelected = selectedValues.includes(id);
    if (isSelected) {
      onChange(selectedValues.filter((v) => v !== id));
    } else {
      if (maxSelection && selectedValues.length >= maxSelection) {
        onMaxLimitExceeded?.();
        return;
      }
      onChange([...selectedValues, id]);
    }
  };

  return (
    <View style={[styles.groupContainer, style]}>
      {options.map((option) => {
        const isSelected = selectedValues.includes(option.id);
        const isDisabled = disabled || option.disabled;

        return (
          <ChoiceChip
            key={option.id}
            label={option.label}
            selected={isSelected}
            disabled={isDisabled}
            showCheckmark={showCheckmark}
            iconNode={option.iconNode}
            onPress={() => handleSelect(option.id)}
          />
        );
      })}
    </View>
  );
}
