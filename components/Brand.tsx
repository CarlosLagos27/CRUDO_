/** Clip de la marca, calcado del logo del kit (reemplazar por el SVG oficial cuando exista). `stroke` en unidades de un lienzo de 24. */
export function Clip({ size = 22, color = 'currentColor', stroke = 1.6 }: { size?: number; color?: string; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="521 542 882 882" fill="none" stroke={color} strokeWidth={(stroke * 882) / 24} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M708 836L894 650C937 607 994 584 1055 584C1191 584 1305 697 1305 834C1305 896 1282 953 1240 995L905 1330C875 1360 836 1382 793 1382C697 1382 619 1296 619 1199C619 1156 635 1118 665 1088L998 753C1015 736 1038 727 1062 727C1117 727 1162 770 1162 825C1162 850 1153 873 1135 890L851 1176" />
    </svg>
  );
}

/** Texto que se escribe letra por letra (solo CSS): cada letra aparece con un retardo escalonado. */
export function Typed({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((ch, i) => (
        <i key={i} className="tw" style={{ ['--k' as string]: i } as React.CSSProperties} aria-hidden="true">
          {ch}
        </i>
      ))}
    </>
  );
}

/** Wordmark: Crudo + guion bajo como barra. */
export function Wordmark({ barColor }: { barColor?: string }) {
  return (
    <span className="wm">
      <Typed text="Crudo" /><i className="wm__bar caret" style={barColor ? { background: barColor } : undefined} />
    </span>
  );
}
