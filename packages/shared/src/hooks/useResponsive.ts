import { useWindowDimensions } from 'react-native';
import { breakpoints as designBreakpoints } from '../theme';

export const breakpoints = {
  mobile: designBreakpoints.medium,
  tablet: designBreakpoints.expanded,
  desktop: designBreakpoints.wide,
} as const;

export function useResponsive() {
  const { width, height, fontScale } = useWindowDimensions();

  const isMobile = width < breakpoints.mobile;
  const isTablet = width >= breakpoints.mobile && width < breakpoints.desktop;
  const isExpanded = width >= breakpoints.tablet;
  const isDesktop = width >= breakpoints.desktop;
  const isLandscape = width > height;

  const columns =
    width < breakpoints.mobile ? 1 :
    width < breakpoints.tablet ? 2 :
    width < breakpoints.desktop ? 3 : 4;

  return {
    width,
    height,
    fontScale,
    isMobile,
    isTablet,
    isExpanded,
    isDesktop,
    isLandscape,
    columns,
  };
}
