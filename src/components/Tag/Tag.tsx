import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon, type IconName } from '@/components/Icon';
import {
  radius,
  spacing,
  useFlavour,
  useThemedStyles,
  type ColorTokens,
  type Flavour,
} from '@/theme';

type TagProps = {
  label: string;
  icon?: IconName;
  /** Food colour for the tag, e.g. the category's colour. Brand pink by default. */
  flavour?: Flavour;
};

/** Small, non-tappable label such as a recipe's category or cuisine. */
export function Tag({ label, icon, flavour }: TagProps) {
  const styles = useThemedStyles(createStyles);
  const tint = useFlavour(flavour ?? 'berry');

  return (
    <View style={[styles.tag, flavour && { backgroundColor: tint.soft }]}>
      {icon ? <Icon name={icon} size={12} color="primary" flavour={flavour} /> : null}
      <AppText variant="caption" color="primary" flavour={flavour} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    tag: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: spacing.xs,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
      borderRadius: radius.pill,
      backgroundColor: colors.primarySoft,
    },
  });
