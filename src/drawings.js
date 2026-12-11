// All scenes share the same cable endpoint at the centre of their adjoining edges.
export function cable(path) {
  return `<svg class="world-wire" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" class="jacket"/><path d="${path}" class="filament"/></svg>`
}

export function cloud() {
  return `<svg viewBox="0 0 220 70" aria-hidden="true"><defs><pattern id="hatch-cloud" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 5 0" stroke="#50594d" stroke-width=".8"/></pattern></defs><path id="billow" d="M3 58q4-12 20-12 2-16 21-14 9-21 30-13 20-33 48-7 23-4 31 17 19-2 26 12 22-2 34 17-90 12-210 0Z" fill="#d0d1af" stroke="#384739" stroke-width="2"/><path d="M9 56q22-6 27-14 7 7 20 4 9-15 22-14 15 8 21-7 14 8 22-2 6 21 21 18 15-7 21 8 22-4 45 9-104 14-199-2Z" fill="url(#hatch-cloud)"/></svg>`
}

// Coordinates trace the original 1536 × 1024 print. Each masked pixel belongs
// to one moving layer; the SVG uses one cached source for all three.
export function seatedWorkbench() {
  const figure='M125 307 L218 353 Q220 256 346 226 Q262 95 405 58 Q550 41 562 160 L622 151 710 138 764 99 798 96 839 110 845 143 824 153 743 180 717 201 684 251 594 317 545 356 630 421 689 403 755 375 783 337 830 307 860 315 883 352 844 380 805 391 774 460 815 477 850 493 941 656 930 714 952 769 910 830 949 850 1030 870 1050 914 1033 946 905 981 810 971 798 916 822 851 776 781 769 738 740 757 782 778 788 819 708 847 615 867 591 845 616 752 543 781 486 797 483 817 633 835 675 906 655 932 618 915 461 880 338 969 380 983 376 1021 313 1024 293 972 325 924 399 885 315 876 308 903 284 896 285 825 416 812 431 785 342 786 216 719 136 547 Z'
  const monitor='M903 242 Q907 146 955 38 Q968 -5 1030 -3 L1298 55 Q1358 74 1358 125 L1349 227 1315 283 1260 300 1192 331 1144 378 Q1117 395 1076 374 L932 297 Q900 279 903 242Z'
  const img='<image href="/assets/workstation.webp" width="1536" height="1024"/>'
  return `<svg class="bench separated" viewBox="0 0 1536 1024" role="img" aria-label="The developer tuning his suspended retro workstation"><defs><clipPath id="person-cut"><path d="${figure}"/></clipPath><clipPath id="monitor-cut"><path d="${monitor}"/></clipPath><mask id="hardware-cut"><rect width="1536" height="1024" fill="white"/><path d="${figure} ${monitor}" fill="black"/></mask></defs><g mask="url(#hardware-cut)">${img}</g><g class="crt-layer" clip-path="url(#monitor-cut)">${img}</g><g class="boy-layer" clip-path="url(#person-cut)">${img}</g></svg>`
}