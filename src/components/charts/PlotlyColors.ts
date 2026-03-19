export function isDark(): boolean {
  return document.documentElement.classList.contains('dark');
}

export const palette = {
  forest: '#1A3C34',
  forestLight: '#2A5C4A',
  sage: '#7D9B8A',
  sageLight: '#A8C4B4',
  copper: '#C17F3E',
  copperLight: '#D4943A',
  ivory: '#FAFAF5',
  cream: '#EDE8D5',
  charcoal: '#2C2C2C',
  charcoalLight: '#4A4A4A',
  nightBg: '#0F1F1B',
  nightSurface: '#162B25',
  nightText: '#E8E4DF',
  nightTextMuted: '#9CA8A2',
  nightBorder: '#2A4A3E',
};

export function mandateColor(status: string, dark: boolean): string {
  const colors: Record<string, [string, string]> = {
    'enacted-insurance': [palette.forest, palette.sage],
    'enacted-workplace': [palette.forestLight, palette.sageLight],
    'enacted-education': [palette.sage, '#5A8A72'],
    'pending': [palette.copper, palette.copperLight],
    'no-action': [palette.cream, palette.nightSurface],
  };
  const pair = colors[status] || colors['no-action'];
  return dark ? pair[1] : pair[0];
}

export function statusLabel(status: string): string {
  const labels: Record<string, string> = {
    'enacted-insurance': 'Enacted (Insurance)',
    'enacted-workplace': 'Enacted (Workplace)',
    'enacted-education': 'Enacted (Education)',
    'pending': 'Pending',
    'no-action': 'No Action',
  };
  return labels[status] || status;
}

export function getLayout(dark: boolean): Record<string, unknown> {
  return {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: {
      color: dark ? palette.nightText : palette.charcoal,
      family: "'Work Sans', sans-serif",
      size: 13,
    },
    margin: { t: 30, r: 20, b: 40, l: 20 },
    xaxis: {
      gridcolor: dark ? palette.nightBorder : palette.cream,
      zerolinecolor: dark ? palette.nightBorder : palette.cream,
    },
    yaxis: {
      gridcolor: dark ? palette.nightBorder : palette.cream,
      zerolinecolor: dark ? palette.nightBorder : palette.cream,
    },
  };
}

export const plotlyConfig = {
  responsive: true,
  displayModeBar: false,
  displaylogo: false,
};

export function observeTheme(chartId: string, onToggle: (dark: boolean) => void): void {
  const observer = new MutationObserver(() => onToggle(isDark()));
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
}
