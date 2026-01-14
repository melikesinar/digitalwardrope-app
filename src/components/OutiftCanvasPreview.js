import React, { useState } from "react";
import { View, Image } from "react-native";

export default function OutfitCanvasPreview({ outfit, style }) {
  const [box, setBox] = useState({ width: 1, height: 1 });

  const savedW = outfit?.canvas?.width ?? 1;
  const savedH = outfit?.canvas?.height ?? 1;

  const fitScale = Math.min(box.width / savedW, box.height / savedH);

  // ✅ Ölçekleme merkezden olunca kaydırma oluyor → top-left’e sabitle
  const fixX = -((savedW * (1 - fitScale)) / 2);
  const fixY = -((savedH * (1 - fitScale)) / 2);

  return (
    <View
      onLayout={(e) => setBox(e.nativeEvent.layout)}
      style={[
        { overflow: "hidden", alignItems: "center", justifyContent: "center" },
        style,
      ]}
    >
      <View
        style={{
          width: savedW,
          height: savedH,
          transform: [
            { translateX: fixX },
            { translateY: fixY },
            { scale: fitScale },
          ],
        }}
      >
        {(outfit?.items || []).map((it, idx) => (
          <Image
            key={it.uid || `${it.id}-${idx}`}
            source={it.image}
            style={{
              position: "absolute",
              width: 110,
              height: 110,
              resizeMode: "contain",
              transform: [
                { translateX: it.x ?? 0 },
                { translateY: it.y ?? 0 },
                { scale: it.scale ?? 1 },
              ],
            }}
          />
        ))}
      </View>
    </View>
  );
}
