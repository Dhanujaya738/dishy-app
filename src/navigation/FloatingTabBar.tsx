import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';

import { AppText } from '@/components/AppText';
import { GradientFill } from '@/components/GradientFill';
import { Icon, type IconName } from '@/components/Icon';
import { useSnackbar } from '@/components/Snackbar';
import {
  fontFamily,
  radius,
  shadows,
  spacing,
  useThemedStyles,
  type ColorTokens,
  type Flavour,
} from '@/theme';

/** Screens inside the tabs that hide the tab bar. */
const FULL_SCREEN_ROUTES = new Set(['RecipeDetail']);

type FloatingTabBarProps = BottomTabBarProps & {
  icons: Record<string, IconName>;
};

/**
 * Each tab lights up in its own colour: Home in the sunset brand gradient,
 * Favourites in berry (the heart), Profile in plum.
 */
const TAB_FLAVOURS: Record<string, Flavour | undefined> = {
  FavouritesTab: 'berry',
  ProfileTab: 'plum',
};

/**
 * A floating, rounded tab bar. The open tab sits on the sunset gradient, so
 * it's obvious where you are, and every tab keeps its text label (icons alone
 * are easy to misread). It is not drawn over the screen, so nothing hides
 * behind it.
 */
export function FloatingTabBar({
  state,
  descriptors,
  navigation,
  insets,
  icons,
}: FloatingTabBarProps) {
  const styles = useThemedStyles(createStyles);
  const { setTabBarHeight } = useSnackbar();

  // A recipe page has its own Save / Share bar, so the tabs step aside there.
  const focusedRoute = state.routes[state.index];
  const hidden =
    focusedRoute !== undefined &&
    FULL_SCREEN_ROUTES.has(getFocusedRouteNameFromRoute(focusedRoute) ?? '');

  // Tell the snackbar how tall the bar is, so messages sit just above it.
  useEffect(() => {
    if (hidden) {
      setTabBarHeight(0);
    }
  }, [hidden, setTabBarHeight]);
  useEffect(() => () => setTabBarHeight(0), [setTabBarHeight]);

  if (hidden) {
    return null;
  }

  return (
    <View
      style={[styles.outer, { paddingBottom: Math.max(insets.bottom, spacing.sm) + spacing.xs }]}
      onLayout={event => setTabBarHeight(Math.round(event.nativeEvent.layout.height))}
    >
      <View style={styles.bar} accessibilityRole="tablist">
        {state.routes.map((route, index) => {
          const options = descriptors[route.key]?.options ?? {};
          const focused = state.index === index;
          const label = options.title ?? route.name;
          const badge = options.tabBarBadge;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
              testID={options.tabBarButtonTestID}
              style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
            >
              <View style={[styles.pill, focused && styles.pillActive]}>
                {focused ? <GradientFill flavour={TAB_FLAVOURS[route.name]} /> : null}
                <View>
                  <Icon
                    name={icons[route.name] ?? 'circle'}
                    size={22}
                    color={focused ? 'onGradient' : 'textMuted'}
                  />
                  {badge !== undefined ? (
                    // On the coloured pill of the open tab the badge flips to a
                    // light chip, so it doesn't vanish into the gradient.
                    <View style={[styles.badge, focused && styles.badgeOnPill]}>
                      <AppText style={styles.badgeText} color={focused ? 'primary' : 'onAccent'}>
                        {String(badge)}
                      </AppText>
                    </View>
                  ) : null}
                </View>
                <AppText
                  variant="caption"
                  color={focused ? 'onGradient' : 'textMuted'}
                  style={focused ? styles.labelActive : undefined}
                  numberOfLines={1}
                >
                  {label}
                </AppText>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    outer: {
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.xs,
      backgroundColor: colors.background,
    },
    bar: {
      flexDirection: 'row',
      padding: spacing.xs + 2,
      gap: spacing.xs,
      borderRadius: radius.pill,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      ...shadows.raised,
    },
    tab: { flex: 1 },
    pressed: { opacity: 0.75 },
    pill: {
      minHeight: 52,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      borderRadius: radius.pill,
      overflow: 'hidden',
    },
    pillActive: { backgroundColor: colors.gradientMiddle },
    labelActive: { fontFamily: fontFamily.semiBold },
    badge: {
      position: 'absolute',
      top: -6,
      right: -12,
      minWidth: 18,
      height: 18,
      paddingHorizontal: 4,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1.5,
      borderColor: colors.surface,
      backgroundColor: colors.accent,
    },
    badgeOnPill: {
      borderColor: 'transparent',
      backgroundColor: colors.surface,
    },
    badgeText: { fontFamily: fontFamily.bold, fontSize: 10, lineHeight: 12 },
  });
