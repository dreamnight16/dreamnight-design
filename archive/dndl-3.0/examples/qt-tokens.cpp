#include "dndl3_tokens.h"

#include <cstdio>

int main() {
  static_assert(dndl3::kTokens.size() > 100);
  const auto canvas = dndl3::paper("--d3-canvas");
  const auto signal = dndl3::terminal("--d3-signal");
  const auto control = dndl3::density("--d3-control-md", true);
  const auto fsBase = dndl3::density("--d3-fs-base", true);
  const auto radius = dndl3::paper("--d3-radius");
  if (canvas.empty() || signal.empty() || control.empty() || fsBase.empty() || radius != "0px") return 1;
  std::printf("version=%.*s canvas=%.*s signal=%.*s compact-control=%.*s compact-fs-base=%.*s radius=%.*s\n",
              static_cast<int>(dndl3::kVersion.size()), dndl3::kVersion.data(),
              static_cast<int>(canvas.size()), canvas.data(),
              static_cast<int>(signal.size()), signal.data(),
              static_cast<int>(control.size()), control.data(),
              static_cast<int>(fsBase.size()), fsBase.data(),
              static_cast<int>(radius.size()), radius.data());
  return 0;
}
