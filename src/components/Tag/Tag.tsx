import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon, type IconName } from '@/components/Icon';
import { radius, spacing, useThemedStyles, type ColorTokens } from '@/theme';

type TagProps = {
  label: string;
  icon?: IconName;
};

/** Small, non-tappable label such as a recipe's category or cuisine. */
export function Tag({ label, icon }: TagProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.tag}>
      {icon ? <Icon name={icon} size={12} color="primary" /> : null}
      <AppText variant="caption" color="primary" numberOfLines={1}>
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
