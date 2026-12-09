# 这是第三方代码，不是本仓库自研

`dsp_search_seed/` 是**移植并内置**的第三方项目，版权不属本仓库。fork 侧只做了一次裁剪式搬运，请勿把它当作本项目的算法实现来阅读或改写。

## 来路

- 上游：`botany233/dsp_search_seed`「戴森球计划种子搜索&查看器」，**GPLv3**。
  本仓库的致谢在前端 `src/SeedViewerResult.jsx`（「本功能基于开源项目…移植集成」）。
- 三代来源见 C++ 头注释：crazyyao0 2022 原作 → botany233 2025.10–2026.02 修改 →
  `static_value.cpp` 的三角函数来自 `soarqin/DSPSeedCalc`；`max_flow.hpp` 来自 atcoder ac-library。

## 本仓库这一份被裁掉了什么

与 `17.种子/种子搜索查看器 V5.1-黑雾搜索版` 源码包逐项比对（2026-12-10）：

| 项 | 状态 |
|---|---|
| `fog_search.hpp`（黑雾条件搜索） | **已删** |
| `DSPGen.cpp` | 已删（只留 `DSPGen.hpp`） |
| `get_galaxy_data.cpp`、`condition_struct.cpp` | 已删 |
| `GUI/`、`tests/`、`docs/`、`language/`、`config/` | 已删 |
| `src/` 目录扁平化 | 是 |
| `wasm_api.*`、`wasm_opencl_stub.cpp` | **本仓库新增**（Emscripten 导出层 + 关掉 OpenCL） |

结论：**这份副本比 V5.1 黑雾版更早，且没有黑雾搜索**。想要黑雾条件搜索，得换更新的上游副本，不能在这份上加。

## 保留但没用的部分

`SeedManager` / `GetDataQueue` / `CheckBatchManager` / `CheckPreciseManager` / `GPUBenchmark` /
条件搜索，只出现在 `python_api.cpp` 与 `search_seed.pyi` 里，全仓 Python 与 JS **无调用**。
本仓库实际只用了「生成星系 + 取数据」这一条路径。

## 编译

- WASM：`scripts/build_seed_wasm.cjs`，`em++` 编 6 个 `.cpp`，需要 `GLM_ROOT` 环境变量。
- Python 扩展：`CApi/search_seed.pyd` 是预编译产物，只支持 **Windows + Python 3.13**（见 `how_to_compile.md`）。

## 本仓库自己写的部分

`public/search_seed.wasm` 的编译脚本、`src/seed_query*.js` 的 Worker 客户端、
`src/SeedViewer*.jsx` 的查看器与统计面板、`backend/` 的 FastAPI 与统计子进程、
camelCase→snake_case 适配层。上游 GUI 未沿用。
