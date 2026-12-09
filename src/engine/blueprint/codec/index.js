/**
 * 蓝图编解码层入口。
 *
 * 《戴森球计划》蓝图串完整格式的严格实现（移植自 dyson-sphere-box Go 编解码器，MIT）：
 * "BLUEPRINT:字段,..." + base64(gzip(二进制)) + 32 位大写 MD5F 校验。
 * 所有函数为纯内存计算，可同时跑在主线程、Worker 与 node:test。
 *
 * 用法：
 *   const doc = decodeBlueprint(text);            // 严格解码（默认强制 MD5F）
 *   const r = encodeBlueprint(doc, 1);            // 编码 + 自检，r.verified 才可信
 *   const withIcons = withItemIcons(doc, [1101]); // 设置封面图标后需重新 encode
 */

/* ───── [标注·蓝图-01] 编解码层的位置与格式要点 ─────────────────────────────
 * 来路:逐字段移植自 dyson-sphere-box 的 helper/blueprint/codec.go(MIT, DarkSKL),
 *       不是本项目自研。改格式前先去对照那份 Go 实现,别凭蓝图样本猜。
 * 三层分工:
 *   decode.js  严格解码:结构错误一律抛 BlueprintError(BP_E_*),strict 只控 MD5F 强校验;
 *              不要为了"宽容解析"放松这里的校验,展示用宽松路径本项目暂时不需要。
 *   encode.js  编码 + 落盘前自检:encode→decode→再 encode 字节级比对,不一致抛
 *              BP_E_SELFCHECK。所以 encode 的返回值只在没抛异常时才可信。
 *   icons.js   封面图标重写后必须重新 encode,否则信封里的图标字段与负载不一致。
 * 格式要点:信封 15 字段 + base64(gzip(二进制)) + 32 位大写 MD5F(游戏魔改的 MD5,
 *           见 md5f.js);二进制里每区 14 字节头,v2 建筑记录的判别字 ≤ -102。
 * 边界:全部纯内存函数,可同时跑主线程、Worker、node:test —— 所以 codec 的 bug
 *       能直接写成单测复现,不需要起浏览器。
 * 相关:docs/游戏机制与源码事实.md;tests/blueprint-codec.test.js
 * ─────────────────────────────────────────────────────────────────────────── */

export {
    BlueprintError,
    MAX_TEXT_BYTES,
    MAX_BUILDING_COUNT,
    MAX_PAYLOAD_BYTES,
    decodeBlueprint,
    decodeBinary,
    decodeText,
    ticksToIso,
    unzip,
    validateBuilding,
} from './decode.js';
export {encodeBlueprint, encodeBinary, envelopeFields, escapeText} from './encode.js';
export {withItemIcons} from './icons.js';
export {md5f} from './md5f.js';
