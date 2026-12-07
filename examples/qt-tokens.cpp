#include "dndl_tokens.h"

#include <iostream>

int main() {
  static_assert(dndl::tokens::kBaseCount > 0);

  std::cout << "version " << dndl::tokens::kVersion << '\n';
  std::cout << "base " << dndl::tokens::kBaseCount << '\n';
  std::cout << "bg " << dndl::tokens::kSysBg << '\n';
  std::cout << "surface " << dndl::tokens::kSysSurface << '\n';
  std::cout << "primary " << dndl::tokens::kSysPrimary << '\n';
  std::cout << "space1 " << dndl::tokens::kSpace1 << '\n';
  std::cout << "control-h " << dndl::tokens::kControlHeight << '\n';
  std::cout << "motion-fast " << dndl::tokens::kMotionSpatialFastMs << "ms\n";
  std::cout << "shape-petal " << dndl::tokens::value("--shape-petal") << '\n';
  std::cout << "shot-bg " << dndl::tokens::productValue("shot", "--sys-bg") << '\n';
  std::cout << "artistic-type " << dndl::tokens::expressionValue("artistic", "--x-type") << '\n';
  return 0;
}
