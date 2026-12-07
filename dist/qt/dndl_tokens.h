// Generated from tokens.json 2.0.0 by scripts/export-platform-tokens.mjs; do not edit.
#pragma once

#include <cstddef>
#include <string_view>

namespace dndl::tokens {

inline constexpr std::string_view kVersion = "2.0.0";
inline constexpr std::string_view kRefCream = "#F6EEDB";
inline constexpr std::string_view kRefPaper = "#FFF8E7";
inline constexpr std::string_view kRefInk = "#12101F";
inline constexpr std::string_view kRefNight = "#0B0918";
inline constexpr std::string_view kRefBlue = "#4238FF";
inline constexpr std::string_view kRefBlueDeep = "#251CB6";
inline constexpr std::string_view kRefCoral = "#FF5B7C";
inline constexpr std::string_view kRefCoralDeep = "#BD2947";
inline constexpr std::string_view kRefMint = "#55E3B8";
inline constexpr std::string_view kRefMintDeep = "#1B9D7B";
inline constexpr std::string_view kRefAcid = "#E4FF4F";
inline constexpr std::string_view kRefAcidDeep = "#99B41C";
inline constexpr std::string_view kRefSakura = "#FFB7D1";
inline constexpr std::string_view kRefLilac = "#C4B2FF";
inline constexpr std::string_view kRefSlate = "#6F6A82";
inline constexpr std::string_view kMoeSakura = "#FFB8D2";
inline constexpr std::string_view kMoeLilac = "#C8B7FF";
inline constexpr std::string_view kMoeSky = "#9EE8FF";
inline constexpr std::string_view kMoeCream = "#FFF3D8";
inline constexpr std::string_view kMoeInk = "#1B1530";
inline constexpr std::string_view kSysBg = "#0B0918";
inline constexpr std::string_view kSysSurface = "#171327";
inline constexpr std::string_view kSysSurface2 = "#211A37";
inline constexpr std::string_view kSysInk = "#F6EEDB";
inline constexpr std::string_view kSysMuted = "#9690AA";
inline constexpr std::string_view kSysLine = "rgba(244,238,220,.17)";
inline constexpr std::string_view kSysLineStrong = "rgba(244,238,220,.38)";
inline constexpr std::string_view kSysPrimary = "#4238FF";
inline constexpr std::string_view kSysOnPrimary = "#F6EEDB";
inline constexpr std::string_view kSysSecondary = "#FF5B7C";
inline constexpr std::string_view kSysSuccess = "#55E3B8";
inline constexpr std::string_view kSysWarning = "#E4FF4F";
inline constexpr std::string_view kSysDanger = "#FF5B7C";
inline constexpr std::string_view kSysContent1 = "#4238FF";
inline constexpr std::string_view kSysContent2 = "#FF5B7C";
inline constexpr std::string_view kSysContent3 = "#55E3B8";
inline constexpr std::string_view kSysContent4 = "#E4FF4F";
inline constexpr std::string_view kSysContent5 = "#C4B2FF";
inline constexpr std::string_view kSysFocus = "#E4FF4F";
inline constexpr int kSpaceUnit = 4;
inline constexpr int kSpace1 = 4;
inline constexpr int kSpace2 = 8;
inline constexpr int kSpace3 = 12;
inline constexpr int kSpace4 = 18;
inline constexpr int kSpace5 = 26;
inline constexpr int kSpace6 = 38;
inline constexpr int kSpace7 = 56;
inline constexpr int kSpace8 = 84;
inline constexpr int kSpaceRail = 84;
inline constexpr int kSpaceTop = 62;
inline constexpr int kSpacePage = 30;
inline constexpr int kSpaceStage = 2000;
inline constexpr int kControlHeight = 40;
inline constexpr int kRowHeight = 52;
inline constexpr std::string_view kTypeDisplay = "\"Dela\",\"JP\",\"Sans\",system-ui,sans-serif";
inline constexpr std::string_view kTypeUi = "\"Rounded\",\"JP\",\"Sans\",system-ui,sans-serif";
inline constexpr std::string_view kTypeBody = "\"Sans\",\"JP\",system-ui,sans-serif";
inline constexpr std::string_view kTypeJp = "\"Maru\",\"JP\",system-ui,sans-serif";
inline constexpr std::string_view kTypeMono = "\"Mono\",ui-monospace,monospace";
inline constexpr int kShape0 = 0;
inline constexpr int kShape1 = 4;
inline constexpr int kShape2 = 10;
inline constexpr int kShape3 = 18;
inline constexpr int kShape4 = 28;
inline constexpr int kShape5 = 40;
inline constexpr int kShapeFull = 999;
inline constexpr int kMotionSpatialFastMs = 350;
inline constexpr int kMotionSpatialDefaultMs = 500;
inline constexpr int kMotionSpatialSlowMs = 650;
inline constexpr int kMotionEffectsFastMs = 150;
inline constexpr int kMotionEffectsDefaultMs = 200;
inline constexpr int kMotionEffectsSlowMs = 300;
inline constexpr int kMotionStandardFastSpatialMs = 350;

struct Token {
  std::string_view name;
  std::string_view value;
};

inline constexpr Token kBase[] = {
  {"--ref-cream", "#F6EEDB"},
  {"--ref-paper", "#FFF8E7"},
  {"--ref-ink", "#12101F"},
  {"--ref-night", "#0B0918"},
  {"--ref-blue", "#4238FF"},
  {"--ref-blue-deep", "#251CB6"},
  {"--ref-coral", "#FF5B7C"},
  {"--ref-coral-deep", "#BD2947"},
  {"--ref-mint", "#55E3B8"},
  {"--ref-mint-deep", "#1B9D7B"},
  {"--ref-acid", "#E4FF4F"},
  {"--ref-acid-deep", "#99B41C"},
  {"--ref-sakura", "#FFB7D1"},
  {"--ref-lilac", "#C4B2FF"},
  {"--ref-slate", "#6F6A82"},
  {"--moe-sakura", "#FFB8D2"},
  {"--moe-lilac", "#C8B7FF"},
  {"--moe-sky", "#9EE8FF"},
  {"--moe-cream", "#FFF3D8"},
  {"--moe-ink", "#1B1530"},
  {"--sys-bg", "#0B0918"},
  {"--sys-surface", "#171327"},
  {"--sys-surface-2", "#211A37"},
  {"--sys-ink", "#F6EEDB"},
  {"--sys-muted", "#9690AA"},
  {"--sys-line", "rgba(244,238,220,.17)"},
  {"--sys-line-strong", "rgba(244,238,220,.38)"},
  {"--sys-primary", "#4238FF"},
  {"--sys-on-primary", "#F6EEDB"},
  {"--sys-secondary", "#FF5B7C"},
  {"--sys-success", "#55E3B8"},
  {"--sys-warning", "#E4FF4F"},
  {"--sys-danger", "#FF5B7C"},
  {"--sys-content-1", "#4238FF"},
  {"--sys-content-2", "#FF5B7C"},
  {"--sys-content-3", "#55E3B8"},
  {"--sys-content-4", "#E4FF4F"},
  {"--sys-content-5", "#C4B2FF"},
  {"--sys-focus", "#E4FF4F"},
  {"--shape-0", "0px"},
  {"--shape-1", "4px"},
  {"--shape-2", "10px"},
  {"--shape-3", "18px"},
  {"--shape-4", "28px"},
  {"--shape-5", "40px"},
  {"--shape-full", "999px"},
  {"--shape-petal", "44px 14px 44px 14px"},
  {"--shape-petal-2", "14px 44px 14px 44px"},
  {"--shape-arch", "999px 999px 18px 18px"},
  {"--shape-leaf", "18px 999px 18px 999px"},
  {"--shape-cut", "0 0 28px 0"},
  {"--shape-bubble", "24px 24px 24px 5px"},
  {"--shape-soft", "30px"},
  {"--type-display", "\"Dela\",\"JP\",\"Sans\",system-ui,sans-serif"},
  {"--type-ui", "\"Rounded\",\"JP\",\"Sans\",system-ui,sans-serif"},
  {"--type-body", "\"Sans\",\"JP\",system-ui,sans-serif"},
  {"--type-jp", "\"Maru\",\"JP\",system-ui,sans-serif"},
  {"--type-mono", "\"Mono\",ui-monospace,monospace"},
  {"--text-display", "clamp(70px,12vw,172px)"},
  {"--text-title", "clamp(40px,6vw,86px)"},
  {"--text-section", "clamp(24px,3vw,38px)"},
  {"--text-body", "14px"},
  {"--text-label", "11px"},
  {"--text-meta", "10px"},
  {"--space-1", "4px"},
  {"--space-2", "8px"},
  {"--space-3", "12px"},
  {"--space-4", "18px"},
  {"--space-5", "26px"},
  {"--space-6", "38px"},
  {"--space-7", "56px"},
  {"--space-8", "84px"},
  {"--density", "1"},
  {"--control-h", "calc(40px * 1)"},
  {"--row-h", "calc(52px * 1)"},
  {"--edge", "1.5px"},
  {"--elev-1", "4px 4px 0 #F6EEDB"},
  {"--elev-2", "8px 8px 0 #F6EEDB"},
  {"--elev-tone", "8px 8px 0 #4238FF"},
  {"--shadow-far", "14px 14px 0 #F6EEDB"},
  {"--spring-expressive-fast-spatial", "cubic-bezier(.42,1.67,.21,.90)"},
  {"--spring-expressive-default-spatial", "cubic-bezier(.38,1.21,.22,1.00)"},
  {"--spring-expressive-slow-spatial", "cubic-bezier(.39,1.29,.35,.98)"},
  {"--spring-expressive-fast-effects", "cubic-bezier(.31,.94,.34,1.00)"},
  {"--spring-expressive-default-effects", "cubic-bezier(.34,.80,.34,1.00)"},
  {"--spring-standard-fast-spatial", "cubic-bezier(.27,1.06,.18,1.00)"},
  {"--dur-spatial-fast", "350ms"},
  {"--dur-spatial-default", "500ms"},
  {"--dur-spatial-slow", "650ms"},
  {"--dur-effects-fast", "150ms"},
  {"--dur-effects-default", "200ms"},
  {"--dur-effects-slow", "300ms"},
  {"--motion-press", "350ms cubic-bezier(.42,1.67,.21,.90)"},
  {"--motion-fast", "150ms cubic-bezier(.31,.94,.34,1.00)"},
  {"--motion-enter", "500ms cubic-bezier(.38,1.21,.22,1.00)"},
  {"--motion-spring", "650ms cubic-bezier(.39,1.29,.35,.98)"},
  {"--ease-out", "cubic-bezier(.16,1,.30,1)"},
  {"--ease-in-out", "cubic-bezier(.65,0,.35,1)"},
  {"--ease-pop", "cubic-bezier(.34,1.56,.64,1)"},
  {"--motion-pop", "420ms cubic-bezier(.42,1.67,.21,.90)"},
  {"--motion-collapse", "380ms cubic-bezier(.55,0,.85,.36)"},
  {"--motion-breathe", "4200ms cubic-bezier(.37,0,.63,1)"},
  {"--x-type", "0.55"},
  {"--x-chroma", "0.5"},
  {"--x-density", "0.5"},
  {"--x-shape", "0.5"},
  {"--x-depth", "0.45"},
  {"--x-motion", "0.45"},
  {"--x-procedural", "0.3"},
};

inline constexpr std::size_t kBaseCount = sizeof(kBase) / sizeof(kBase[0]);

inline constexpr Token kProductSignal[] = {
  {"--sys-bg", "#0B0918"},
  {"--sys-surface", "#171327"},
  {"--sys-surface-2", "#211A37"},
  {"--sys-ink", "#F6EEDB"},
  {"--sys-muted", "#9690AA"},
  {"--sys-primary", "#4238FF"},
  {"--sys-secondary", "#FF5B7C"},
  {"--sys-line", "rgba(244,238,220,.17)"},
  {"--sys-line-strong", "rgba(244,238,220,.38)"},
};

inline constexpr Token kProductShot[] = {
  {"--sys-bg", "#E9E3D2"},
  {"--sys-surface", "#FFF8E7"},
  {"--sys-surface-2", "#F2EBDA"},
  {"--sys-ink", "#12101F"},
  {"--sys-muted", "#6B6577"},
  {"--sys-primary", "#4238FF"},
  {"--sys-secondary", "#55E3B8"},
  {"--sys-line", "rgba(18,16,31,.16)"},
  {"--sys-line-strong", "rgba(18,16,31,.38)"},
};

inline constexpr Token kProductLab[] = {
  {"--sys-bg", "#EFEADC"},
  {"--sys-surface", "#FFF8E7"},
  {"--sys-surface-2", "#F3EDDD"},
  {"--sys-ink", "#12101F"},
  {"--sys-muted", "#696373"},
  {"--sys-primary", "#4238FF"},
  {"--sys-secondary", "#FF5B7C"},
  {"--sys-line", "rgba(18,16,31,.14)"},
  {"--sys-line-strong", "rgba(18,16,31,.34)"},
};

inline constexpr Token kProductDream[] = {
  {"--sys-bg", "#0D0918"},
  {"--sys-surface", "#191129"},
  {"--sys-surface-2", "#241837"},
  {"--sys-ink", "#F6EEDB"},
  {"--sys-muted", "#9A91AE"},
  {"--sys-primary", "#FF5B7C"},
  {"--sys-secondary", "#C4B2FF"},
  {"--sys-line", "rgba(244,238,220,.17)"},
  {"--sys-line-strong", "rgba(244,238,220,.4)"},
};

inline constexpr Token kExpressionFunctional[] = {
  {"--x-type", "0.2"},
  {"--x-chroma", "0.3"},
  {"--x-density", "0.85"},
  {"--x-shape", "0.28"},
  {"--x-depth", "0.22"},
  {"--x-motion", "0.2"},
  {"--x-procedural", "0.08"},
};

inline constexpr Token kExpressionExpressive[] = {
  {"--x-type", "0.6"},
  {"--x-chroma", "0.62"},
  {"--x-density", "0.55"},
  {"--x-shape", "0.6"},
  {"--x-depth", "0.52"},
  {"--x-motion", "0.6"},
  {"--x-procedural", "0.4"},
};

inline constexpr Token kExpressionArtistic[] = {
  {"--x-type", "1"},
  {"--x-chroma", "0.9"},
  {"--x-density", "0.35"},
  {"--x-shape", "0.92"},
  {"--x-depth", "0.8"},
  {"--x-motion", "0.9"},
  {"--x-procedural", "0.85"},
};

struct TokenSet {
  std::string_view name;
  const Token* tokens;
  std::size_t count;
};

inline constexpr TokenSet kProducts[] = {
  {"signal", kProductSignal, sizeof(kProductSignal) / sizeof(kProductSignal[0])},
  {"shot", kProductShot, sizeof(kProductShot) / sizeof(kProductShot[0])},
  {"lab", kProductLab, sizeof(kProductLab) / sizeof(kProductLab[0])},
  {"dream", kProductDream, sizeof(kProductDream) / sizeof(kProductDream[0])},
};

inline constexpr TokenSet kExpressions[] = {
  {"functional", kExpressionFunctional, sizeof(kExpressionFunctional) / sizeof(kExpressionFunctional[0])},
  {"expressive", kExpressionExpressive, sizeof(kExpressionExpressive) / sizeof(kExpressionExpressive[0])},
  {"artistic", kExpressionArtistic, sizeof(kExpressionArtistic) / sizeof(kExpressionArtistic[0])},
};

inline constexpr std::string_view value(std::string_view name) noexcept {
  for (const Token& token : kBase) {
    if (token.name == name) return token.value;
  }
  return {};
}

inline constexpr std::string_view productValue(std::string_view product, std::string_view name) noexcept {
  for (const TokenSet& set : kProducts) {
    if (set.name != product) continue;
    for (std::size_t index = 0; index < set.count; index += 1) {
      if (set.tokens[index].name == name) return set.tokens[index].value;
    }
    return value(name);
  }
  return {};
}

inline constexpr std::string_view expressionValue(std::string_view expression, std::string_view name) noexcept {
  for (const TokenSet& set : kExpressions) {
    if (set.name != expression) continue;
    for (std::size_t index = 0; index < set.count; index += 1) {
      if (set.tokens[index].name == name) return set.tokens[index].value;
    }
    return value(name);
  }
  return {};
}

}  // namespace dndl::tokens
