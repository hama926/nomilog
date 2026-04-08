import { useState, useEffect, useRef } from "react";

// ==============================
// DATA: 緑茶カラーホイール
// ==============================
const TEA_COLORS = [
  { id: "usui-kiiro",    label: "淡い黄色",      hex: "#f5f0c0", desc: "ほうじ茶・番茶系" },
  { id: "kiiromi-ryoku", label: "黄緑がかった緑", hex: "#c8dc78", desc: "煎茶・深蒸し" },
  { id: "azayaka-ryoku", label: "鮮やかな緑",    hex: "#7fba3a", desc: "かぶせ茶・玉露" },
  { id: "fukai-ryoku",   label: "深い緑",         hex: "#3a7a2a", desc: "抹茶・深蒸し濃" },
  { id: "cha-iro",       label: "茶褐色",         hex: "#a06030", desc: "ほうじ茶・番茶" },
  { id: "toumeikan",     label: "透明感のある緑", hex: "#d8f0b8", desc: "玉緑茶・茎茶" },
  { id: "oudo",          label: "黄土色",         hex: "#d4a050", desc: "古茶・熟成茶" },
];

// ==============================
// DATA: 緑茶フレーバーホイール（三井農林準拠＋穀物系追加）
// ==============================
const TEA_AROMAS = [
  { category: "Green（グリーン）",   color: "#7fc85a", terms: ["若葉","青草","きぬさや","ほうれん草","枝豆"] },
  { category: "Vegetal（ベジタル）", color: "#5aaa3a", terms: ["ゆでほうれん草","わかめ","海苔","磯","昆布"] },
  { category: "Cereal（穀物系）",    color: "#c8a850", terms: ["とうもろこし","さつまいも","栗","ゆで芋","黒糖","きな粉","麦"] },
  { category: "Floral（フローラル）",color: "#e8a0c0", terms: ["すみれ","茉莉花","バラ","金木犀","蓮の花"] },
  { category: "Fruity（フルーティ）",color: "#f0b050", terms: ["マスカット","梨","りんご","ライチ","柑橘"] },
  { category: "Sweet（スウィート）", color: "#e8d070", terms: ["蜜","甘草","柏もち","きな粉","バニラ"] },
  { category: "Roasted（ロースト）", color: "#c07030", terms: ["煎り米","玄米","ほうじ","焦げ","栗"] },
  { category: "Dry（ドライ）",       color: "#a09060", terms: ["干し草","わら","木","紙","土"] },
  { category: "Umami（旨み）",       color: "#60a878", terms: ["だし","覆い香","昆布旨み","磯旨み","甘旨"] },
  { category: "Spicy（スパイシー）", color: "#d06040", terms: ["山椒","生姜","ミント","シナモン","クローブ"] },
];

// ==============================
// DATA: ウイスキー
// ==============================
const WHISKEY_COLORS = [
  { id: "pale-gold",  label: "ペールゴールド", hex: "#f5e898", desc: "若いモルト・グレーン" },
  { id: "gold",       label: "ゴールド",       hex: "#e8c040", desc: "軽熟成バーボン・モルト" },
  { id: "amber",      label: "アンバー",       hex: "#d08020", desc: "中熟成" },
  { id: "deep-amber", label: "ディープアンバー",hex: "#b05810", desc: "長熟成・シェリー樽" },
  { id: "mahogany",   label: "マホガニー",     hex: "#7a3010", desc: "長熟成・ダークシェリー" },
  { id: "copper",     label: "カッパー",       hex: "#c06830", desc: "バーボン・ライ系" },
];
const WHISKEY_AROMAS = [
  { category: "Fruity（フルーティ）",  color: "#e8702a", terms: ["リンゴ","洋梨","チェリー","プラム","バナナ","レーズン","柑橘"] },
  { category: "Floral（フローラル）",  color: "#e890c0", terms: ["花蜜","バラ","ハーブ","ハネーサックル","香水"] },
  { category: "Cereal（シリアル）",    color: "#d4b050", terms: ["麦芽","クッキー","クリーム","バター","パン"] },
  { category: "Woody（ウッディ）",     color: "#a05820", terms: ["バニラ","キャラメル","トースト","オーク","シナモン","チョコ","コーヒー"] },
  { category: "Peaty（ピーティ）",     color: "#708070", terms: ["スモーキー","ピート","磯","薬品","タール","燻製"] },
  { category: "Winey（ワイニー）",     color: "#905090", terms: ["シェリー","ポート","ドライフルーツ","ナッツ","チョコレート"] },
  { category: "Feinty（フェインティ）",color: "#806840", terms: ["蜂蜜","革","ロウソク","花粉","甘草"] },
  { category: "Sulphury（サルファリー）",color:"#a0a040", terms: ["マッチ","ゴム","野菜","酵母","チーズ"] },
];

// ==============================
// DATA: 日本酒
// ==============================
const SAKE_COLORS = [
  { id: "colorless",   label: "無色透明",    hex: "#f8f8f8", border: "#ccc", desc: "大吟醸・吟醸" },
  { id: "pale-yellow", label: "淡い黄色",    hex: "#fdf5c0", desc: "普通酒・本醸造" },
  { id: "light-gold",  label: "薄金色",      hex: "#f0d878", desc: "純米酒・熟成" },
  { id: "amber-sake",  label: "琥珀色",      hex: "#d4a040", desc: "古酒・長期熟成" },
  { id: "light-green", label: "薄緑がかった",hex: "#d8f0d0", desc: "新酒・にごり" },
  { id: "nigori",      label: "白濁",        hex: "#f0ece0", desc: "にごり酒" },
];
const SAKE_AROMAS = [
  { category: "吟醸香・果実様",      color: "#f0b0d0", terms: ["バナナ","りんご","洋なし","メロン","いちご","柑橘","マスカット","ライチ"] },
  { category: "花様・フローラル",    color: "#e8a0e8", terms: ["バラ","すみれ","ジャスミン","金木犀","白い花"] },
  { category: "米・麹様",            color: "#e8d898", terms: ["白米","甘酒","味噌","醤油麹","麦芽"] },
  { category: "甘・蜜様",            color: "#f0d040", terms: ["蜂蜜","キャラメル","水飴","砂糖","黒糖"] },
  { category: "熟成・ナッツ様",      color: "#c09040", terms: ["ナッツ","カラメル","チョコ","シェリー","きのこ","土"] },
  { category: "乳酸・ヨーグルト様",  color: "#d8e8f8", terms: ["ヨーグルト","チーズ","バター","乳酸","クリーム"] },
  { category: "木・草様",            color: "#90b870", terms: ["竹","木材","草","松","スパイス","ハーブ"] },
  { category: "アルコール・その他",  color: "#b0c8e0", terms: ["酢","アルコール","清涼感","フレッシュ","ミント"] },
];

// ==============================
// DATA: レーダーチャート評価項目
// ==============================
const RADAR_AXES = {
  tea: [
    { key: "aroma",       label: "香り" },
    { key: "umami",       label: "旨み" },
    { key: "sweetness",   label: "甘み" },
    { key: "astringency", label: "渋み" },
    { key: "aftertaste",  label: "余韻" },
    { key: "clarity",     label: "水色" },
  ],
  whiskey: [
    { key: "aroma",      label: "香り" },
    { key: "sweetness",  label: "甘み" },
    { key: "smokiness",  label: "スモーク" },
    { key: "complexity", label: "複雑さ" },
    { key: "finish",     label: "余韻" },
    { key: "balance",    label: "バランス" },
  ],
  sake: [
    { key: "aroma",     label: "香り" },
    { key: "umami",     label: "旨み" },
    { key: "sweetness", label: "甘み" },
    { key: "acidity",   label: "酸味" },
    { key: "finish",    label: "余韻" },
    { key: "mouthfeel", label: "口当たり" },
  ],
};

// ==============================
// DATA: テイスティングメモ クイックワード
// ==============================
const QUICK_WORDS = {
  taste: {
    tea:     ["まろやか","すっきり","コクがある","渋い","甘い","旨みたっぷり","さっぱり","ふくよか","重厚","軽快","クリア","複雑"],
    whiskey: ["スムーズ","ドライ","甘い","辛口","複雑","まろやか","スパイシー","重厚","軽快","ウォーミング","クリーミー","オイリー"],
    sake:    ["淡麗","濃醇","甘口","辛口","旨口","まろやか","すっきり","フルーティ","コクがある","軽快","キレがいい","柔らか"],
  },
  aftertaste: {
    tea:     ["さっぱり","長く続く","短い","余韻豊か","甘みが残る","渋みが残る","旨みが残る","爽快","ほのか","消えるように"],
    whiskey: ["長い","短い","ドライ","甘い","スモーキー","ウォーミング","フルーティ","クリーン","複雑","スパイシー"],
    sake:    ["キレがいい","長い","短い","甘みが残る","酸味が残る","旨みが残る","すっきり","余韻豊か","ほのか","クリーン"],
  },
  overall: {
    tea:     ["また飲みたい","日常使いに最適","贈り物にも","食事に合う","単独で楽しむ","上品","個性的","コスパ良好","季節を感じる","ほっとする"],
    whiskey: ["ロックで","水割りで","ストレートで","食後に","食前に","ゆっくり楽しむ","コレクションしたい","プレゼントに","また買いたい","個性的"],
    sake:    ["冷やして","常温で","燗で","食事に合う","単独で","お祝いに","日常使いに","また飲みたい","コスパ良好","個性的"],
  },
};

// ==============================
// DATA: 場所
// ==============================
const PLACE_PRESETS = ["自宅","職場","友人宅","居酒屋","バー","日本茶カフェ","料亭・割烹","旅館・ホテル","酒造・茶園見学","イベント・試飲会","通販・取り寄せ"];

// ==============================
// DATA: 価格帯
// ==============================
const PRICE_RANGES = {
  tea:     ["〜500円","500〜1,000円","1,000〜1,500円","1,500〜2,000円","2,000〜3,000円","3,000〜5,000円","5,000〜10,000円","10,000円〜"],
  whiskey: ["〜1,000円","1,000〜2,000円","2,000〜3,000円","3,000〜5,000円","5,000〜8,000円","8,000〜12,000円","12,000〜20,000円","20,000円〜"],
  sake:    ["〜1,000円","1,000〜2,000円","2,000〜3,000円","3,000〜5,000円","5,000〜8,000円","8,000〜12,000円","12,000〜20,000円","20,000円〜"],
};

// ==============================
// DATA: 呑み方
// ==============================
const SERVING_STYLES = {
  // 日本茶：水出し〜熱々まで温度帯
  tea: [
    { id: "cold-brew",  label: "水出し",   sub: "〜15℃",   emoji: "🧊", color: "#7bb8d8", desc: "水出し・冷茶" },
    { id: "cold",       label: "冷茶",     sub: "15〜30℃", emoji: "❄️", color: "#a8d4e8", desc: "冷やした緑茶" },
    { id: "warm",       label: "ぬるめ",   sub: "50〜60℃", emoji: "🌡️", color: "#b8d8a0", desc: "繊細な茶葉向き" },
    { id: "mid",        label: "中温",     sub: "60〜70℃", emoji: "☕", color: "#d8c870", desc: "煎茶・かぶせ茶" },
    { id: "mid-high",   label: "やや高め", sub: "70〜80℃", emoji: "♨️", color: "#e8a850", desc: "深蒸し・番茶" },
    { id: "high",       label: "高め",     sub: "80〜90℃", emoji: "🔥", color: "#e87830", desc: "ほうじ茶・玄米茶" },
    { id: "hot",        label: "熱々",     sub: "90〜100℃",emoji: "🌋", color: "#d84020", desc: "玄米茶・番茶" },
  ],
  // ウイスキー：基本9スタイル
  whiskey: [
    { id: "straight",     label: "ストレート",       sub: "ニート",     emoji: "🥃", color: "#c4853a", desc: "原液そのまま・香りを最大限に" },
    { id: "twice-up",     label: "トワイスアップ",    sub: "1:1加水",    emoji: "💧", color: "#a06828", desc: "常温水で1:1割・テイスティングの基本" },
    { id: "on-the-rocks", label: "ロック",            sub: "オンザロック",emoji: "🧊", color: "#6898b8", desc: "大きめ氷でゆっくり変化を楽しむ" },
    { id: "half-rock",    label: "ハーフロック",      sub: "氷+水割り",  emoji: "🫗", color: "#88a8c0", desc: "氷と常温水で2:1割" },
    { id: "water",        label: "水割り",            sub: "1:2〜2.5",   emoji: "🌊", color: "#78a8d0", desc: "すっきり飲みやすく" },
    { id: "highball",     label: "ハイボール",        sub: "ソーダ割り", emoji: "🍹", color: "#78c8b0", desc: "炭酸で割る・食事によく合う" },
    { id: "hot",          label: "お湯割り",          sub: "ホットウイスキー",emoji:"♨️",color:"#d07840",desc:"80℃お湯で割る・香りが柔らかく" },
    { id: "mist",         label: "ミスト",            sub: "クラッシュアイス",emoji:"❄️",color:"#88b8e0",desc:"砕いた氷で冷やす" },
    { id: "float",        label: "ウイスキーフロート", sub: "フロート",   emoji: "🌊", color: "#9898c8", desc: "水の上にフロートさせる" },
  ],
  // 日本酒：雪冷え〜飛び切り燗（9段階・正式名称）
  sake: [
    { id: "yukibie",     label: "雪冷え",     sub: "5℃",     emoji: "❄️",  color: "#a8d0e8", desc: "キンと冷やす・シャープな味わい" },
    { id: "hanabie",     label: "花冷え",     sub: "10℃",    emoji: "🌸",  color: "#c8d8f0", desc: "吟醸酒・フルーティな香りが映える" },
    { id: "suzubie",     label: "涼冷え",     sub: "15℃",    emoji: "🌿",  color: "#b8d8c8", desc: "テイスティングに適した温度" },
    { id: "hiya",        label: "冷や",       sub: "20℃前後", emoji: "🍶",  color: "#d8d8c0", desc: "常温・本来の味わいが出る" },
    { id: "hinataKan",   label: "日向燗",     sub: "30℃",    emoji: "☀️",  color: "#e8d8a0", desc: "ほんのり温か・香りが立ちはじめる" },
    { id: "hitohada",    label: "人肌燗",     sub: "35℃",    emoji: "🤲",  color: "#e8c890", desc: "体温近く・米と麹の香りがふくらむ" },
    { id: "nurukan",     label: "ぬる燗",     sub: "40℃",    emoji: "♨️",  color: "#e8b870", desc: "旨みと甘みが最も広がる温度" },
    { id: "jokan",       label: "上燗",       sub: "45℃",    emoji: "🔥",  color: "#e8a050", desc: "香りが引き立ち旨みも際立つ" },
    { id: "atsuKan",     label: "熱燗",       sub: "50℃",    emoji: "🌋",  color: "#d87030", desc: "キリッとした辛口・冬の定番" },
    { id: "tobikiri",    label: "飛び切り燗", sub: "55〜60℃", emoji: "⚡",  color: "#c85020", desc: "最高温・シャープで刺激的な辛口" },
  ],
};

// ==============================
// DRINK TYPES
// ==============================
const DRINK_TYPES = [
  { id: "tea",     label: "日本茶",    emoji: "🍵", color: "#4a7c59", colors: TEA_COLORS,     aromas: TEA_AROMAS },
  { id: "whiskey", label: "ウイスキー",emoji: "🥃", color: "#c4853a", colors: WHISKEY_COLORS, aromas: WHISKEY_AROMAS },
  { id: "sake",    label: "日本酒",    emoji: "🍶", color: "#5b7fa6", colors: SAKE_COLORS,    aromas: SAKE_AROMAS },
];

// ==============================
// EMPTY NOTE
// ==============================
const emptyNote = () => ({
  id: Date.now(),
  type: "tea",
  name: "",
  producer: "",
  date: new Date().toISOString().split("T")[0],
  place: "自宅",
  servingStyle: "",
  priceRange: "",
  colorId: null,
  aromas: [],
  radar: {},
  taste: "",
  aftertaste: "",
  overall: "",
  image: null,
});

const STORAGE_KEY = "nomilog_notes_v1";

// ==============================
// RadarChart
// ==============================
function RadarChart({ axes, values, onChange, color = "#4a7c59", size = 200 }) {
  const n = axes.length;
  const cx = size / 2, cy = size / 2;
  const r = size * 0.36;
  const max = 5;
  const angleOf = i => (Math.PI * 2 * i / n) - Math.PI / 2;
  const pt = (i, val) => {
    const a = angleOf(i);
    const d = (val / max) * r;
    return [cx + d * Math.cos(a), cy + d * Math.sin(a)];
  };
  const gridPolygons = [1,2,3,4,5].map(level => (
    <polygon key={level} points={axes.map((_,i) => pt(i,level).join(",")).join(" ")}
      fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="0.6" />
  ));
  const axisLines = axes.map((_,i) => {
    const [x,y] = pt(i, max);
    return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(0,0,0,0.1)" strokeWidth="0.8" />;
  });
  const valuePts = axes.map((a,i) => pt(i, values[a.key]||0).join(",")).join(" ");
  const labels = axes.map((a,i) => {
    const [x,y] = pt(i, max + 0.85);
    return (
      <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
        fontSize="10" fill="#5a4e3e" fontFamily="'Hiragino Mincho ProN','Yu Mincho',serif">
        {a.label}
      </text>
    );
  });
  const dots = axes.flatMap((a,i) =>
    [1,2,3,4,5].map(level => {
      const [x,y] = pt(i, level);
      const isActive = (values[a.key]||0) >= level;
      return (
        <circle key={`${i}-${level}`} cx={x} cy={y} r={onChange ? 5.5 : 2.5}
          fill={isActive ? color : "rgba(200,190,170,0.35)"}
          stroke={isActive ? color : "rgba(180,170,150,0.4)"} strokeWidth="1"
          style={{ cursor: onChange ? "pointer" : "default" }}
          onClick={() => onChange && onChange(a.key, level)} />
      );
    })
  );
  return (
    <svg width={size} height={size} style={{ overflow: "visible" }}>
      {gridPolygons}{axisLines}
      <polygon points={valuePts} fill={color+"28"} stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      {labels}{dots}
    </svg>
  );
}

// ==============================
// ColorPicker
// ==============================
function ColorPicker({ colors, selected, onSelect }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "6px" }}>
      {colors.map(c => (
        <div key={c.id} onClick={() => onSelect(c.id === selected ? null : c.id)}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", width: "58px" }}>
          <div style={{
            width: "38px", height: "38px", borderRadius: "50%",
            background: c.hex,
            border: c.id === selected ? "3px solid #2d5a3d" : `1.5px solid ${c.border || "rgba(0,0,0,0.18)"}`,
            boxShadow: c.id === selected ? "0 0 0 2.5px #9bc4a8" : "0 1px 4px rgba(0,0,0,0.12)",
            transform: c.id === selected ? "scale(1.18)" : "scale(1)",
            transition: "all 0.15s",
          }} />
          <span style={{ fontSize: "9px", color: "#7a6e5e", textAlign: "center", marginTop: "4px", lineHeight: "1.2", maxWidth: "56px", fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif" }}>
            {c.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ==============================
// AromaWheel
// ==============================
function AromaWheel({ aromaData, selected, onToggle, accentColor }) {
  const [openCat, setOpenCat] = useState(null);
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "6px" }}>
        {aromaData.map(cat => {
          const isOpen = openCat === cat.category;
          const hasSel = cat.terms.some(t => selected.includes(t));
          return (
            <button key={cat.category}
              onClick={() => setOpenCat(isOpen ? null : cat.category)}
              style={{
                padding: "5px 10px", borderRadius: "16px",
                border: hasSel ? `2px solid ${cat.color}` : "1.5px solid #d0c8b8",
                background: hasSel ? cat.color + "22" : "rgba(255,255,255,0.6)",
                color: hasSel ? cat.color : "#7a6e5e",
                fontSize: "12px", cursor: "pointer",
                fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
                fontWeight: hasSel ? "bold" : "normal",
                transition: "all 0.15s",
              }}>
              {hasSel && "✓ "}{cat.category}
            </button>
          );
        })}
      </div>
      {openCat && (() => {
        const cat = aromaData.find(c => c.category === openCat);
        return (
          <div style={{ background: "rgba(255,255,255,0.92)", borderRadius: "10px", padding: "10px 12px", border: `1.5px solid ${cat.color}50`, marginBottom: "6px" }}>
            <div style={{ fontSize: "11px", color: "#9a8a70", marginBottom: "6px", letterSpacing: "1px" }}>{cat.category}</div>
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              {cat.terms.map(term => {
                const sel = selected.includes(term);
                return (
                  <span key={term} onClick={() => onToggle(term)}
                    style={{
                      display: "inline-block", padding: "5px 11px", margin: "3px",
                      borderRadius: "16px", fontSize: "13px", cursor: "pointer",
                      border: sel ? `1.5px solid ${cat.color}` : "1.5px solid #d0c8b8",
                      background: sel ? cat.color + "20" : "rgba(255,255,255,0.5)",
                      color: sel ? cat.color : "#6a5e50",
                      fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
                      transition: "all 0.15s", userSelect: "none",
                    }}>
                    {sel ? "✓ " : ""}{term}
                  </span>
                );
              })}
            </div>
          </div>
        );
      })()}
      {selected.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "3px", marginTop: "4px" }}>
          {selected.map(t => (
            <span key={t} onClick={() => onToggle(t)}
              style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "10px", background: accentColor+"15", color: accentColor, border: `1px solid ${accentColor}40`, cursor: "pointer", fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif" }}>
              × {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ==============================
// QuickMemoField: ワンタップ＋自由記述
// ==============================
function QuickMemoField({ fieldKey, drinkType, value, onChange, placeholder }) {
  const words = QUICK_WORDS[fieldKey]?.[drinkType] || [];
  const appendWord = (word) => {
    const sep = value && !value.endsWith("　") && !value.endsWith(" ") && !value.endsWith("、") ? "・" : "";
    onChange(value + sep + word);
  };
  return (
    <div style={{ marginBottom: "14px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "6px" }}>
        {words.map(w => (
          <span key={w} onClick={() => appendWord(w)}
            style={{
              fontSize: "12px", padding: "4px 10px", borderRadius: "14px",
              background: "rgba(255,255,255,0.7)", border: "1.5px solid #d4c8aa",
              color: "#6a5e4e", cursor: "pointer", userSelect: "none",
              fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
              transition: "all 0.12s",
            }}
            onMouseEnter={e => { e.target.style.background = "#e8f2eb"; e.target.style.borderColor = "#4a7c59"; }}
            onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.7)"; e.target.style.borderColor = "#d4c8aa"; }}>
            {w}
          </span>
        ))}
      </div>
      <textarea
        style={{
          width: "100%", padding: "10px 12px", borderRadius: "8px",
          border: "1.5px solid #d4c8aa", background: "rgba(250,247,240,0.8)",
          fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
          fontSize: "14px", color: "#3a2e1e", outline: "none",
          resize: "vertical", minHeight: "56px", boxSizing: "border-box",
        }}
        placeholder={placeholder}
        value={value || ""}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}

// ==============================
// PlacePicker: 場所選択
// ==============================
function PlacePicker({ value, onChange }) {
  const [custom, setCustom] = useState(!PLACE_PRESETS.includes(value) && value !== "自宅");
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "8px" }}>
        {PLACE_PRESETS.map(p => (
          <span key={p} onClick={() => { onChange(p); setCustom(false); }}
            style={{
              fontSize: "12px", padding: "5px 11px", borderRadius: "14px",
              border: value === p && !custom ? "1.5px solid #4a7c59" : "1.5px solid #d4c8aa",
              background: value === p && !custom ? "#e8f2eb" : "rgba(255,255,255,0.6)",
              color: value === p && !custom ? "#2d5a3d" : "#6a5e4e",
              cursor: "pointer", userSelect: "none",
              fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
              transition: "all 0.12s",
            }}>
            {p}
          </span>
        ))}
        <span onClick={() => setCustom(true)}
          style={{
            fontSize: "12px", padding: "5px 11px", borderRadius: "14px",
            border: custom ? "1.5px solid #c4853a" : "1.5px solid #d4c8aa",
            background: custom ? "#fdf0e0" : "rgba(255,255,255,0.6)",
            color: custom ? "#c4853a" : "#6a5e4e",
            cursor: "pointer", userSelect: "none",
            fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
          }}>
          ✏️ その他
        </span>
      </div>
      {custom && (
        <input
          style={{
            width: "100%", padding: "9px 12px", borderRadius: "8px",
            border: "1.5px solid #c4853a", background: "rgba(250,247,240,0.8)",
            fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
            fontSize: "14px", color: "#3a2e1e", outline: "none",
            boxSizing: "border-box",
          }}
          placeholder="場所を入力（例：渋谷の日本茶専門店）"
          value={PLACE_PRESETS.includes(value) ? "" : value}
          onChange={e => onChange(e.target.value)}
          autoFocus
        />
      )}
    </div>
  );
}

// ==============================
// ServingStylePicker
// ==============================
function ServingStylePicker({ drinkType, value, onChange }) {
  const styles = SERVING_STYLES[drinkType] || [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {styles.map(s => {
        const isSelected = value === s.id;
        return (
          <div
            key={s.id}
            onClick={() => onChange(isSelected ? "" : s.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 14px",
              borderRadius: "12px",
              border: isSelected ? `2px solid ${s.color}` : "1.5px solid #d4c8aa",
              background: isSelected ? s.color + "18" : "rgba(255,255,255,0.55)",
              cursor: "pointer",
              transition: "all 0.15s",
              userSelect: "none",
            }}
          >
            {/* 温度バー（日本茶・日本酒）またはアイコン（ウイスキー） */}
            <span style={{ fontSize: "20px", flexShrink: 0, width: "26px", textAlign: "center" }}>
              {s.emoji}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                <span style={{
                  fontSize: "14px",
                  fontWeight: isSelected ? "bold" : "normal",
                  color: isSelected ? s.color : "#3a2e1e",
                  fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
                }}>
                  {s.label}
                </span>
                <span style={{
                  fontSize: "11px",
                  color: isSelected ? s.color : "#9a8a70",
                  fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
                }}>
                  {s.sub}
                </span>
              </div>
              <div style={{
                fontSize: "11px",
                color: "#9a8a70",
                marginTop: "1px",
                fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
              }}>
                {s.desc}
              </div>
            </div>
            {/* 選択インジケーター */}
            <div style={{
              width: "18px", height: "18px",
              borderRadius: "50%",
              border: isSelected ? `2px solid ${s.color}` : "2px solid #d4c8aa",
              background: isSelected ? s.color : "transparent",
              flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {isSelected && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ==============================
// SVG Decorations
// ==============================
const GlassIcon = ({ type, size = 28 }) => {
  if (type === "whiskey") return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <rect x="7" y="9" width="14" height="15" rx="2" fill="#c4853a" opacity="0.8"/>
      <rect x="10" y="6" width="8" height="4" rx="1" fill="#a06020"/>
      <rect x="7" y="16" width="14" height="3" fill="#e8a050" opacity="0.35"/>
    </svg>
  );
  if (type === "sake") return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <ellipse cx="14" cy="19" rx="7" ry="6" fill="#dbeafe" opacity="0.85"/>
      <path d="M7 19 Q8 9 14 7 Q20 9 21 19" fill="#e8f4fd" opacity="0.7"/>
      <ellipse cx="14" cy="19" rx="7" ry="2.5" fill="#93c5fd" opacity="0.35"/>
    </svg>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M14 3C10 3 5 7 5 12c0 3.5 2 6.5 5 8l1 5h6l1-5c3-1.5 5-4.5 5-8 0-5-4-9-9-9z" fill="#4a7c59" opacity="0.82"/>
      <path d="M14 3c0 0 2.5 5 2.5 9s-2.5 9-2.5 9" stroke="#fff" strokeWidth="1" opacity="0.35"/>
    </svg>
  );
};

const NoteDecor = () => (
  <svg width="90" height="65" viewBox="0 0 90 65" fill="none"
    style={{ position: "absolute", right: "-6px", top: "-6px", opacity: 0.05, pointerEvents: "none" }}>
    <circle cx="70" cy="18" r="32" fill="#4a7c59" />
    <path d="M8 52 Q28 32 48 52 Q68 72 88 52" stroke="#4a7c59" strokeWidth="2" fill="none" />
  </svg>
);

// ==============================
// MAIN APP
// ==============================
export default function App() {
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
  });
  const [view, setView]       = useState("list");
  const [editNote, setEditNote] = useState(null);
  const [filterType, setFilterType] = useState("all");
  const [aiLoading, setAiLoading]   = useState(false);
  const [aiText, setAiText]         = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const currentDt = DRINK_TYPES.find(t => t.id === (editNote?.type || "tea"));

  const saveNote = (note) => {
    setNotes(prev => {
      const idx = prev.findIndex(n => n.id === note.id);
      if (idx >= 0) { const a = [...prev]; a[idx] = note; return a; }
      return [note, ...prev];
    });
    setView("list"); setEditNote(null);
  };

  const deleteNote = (id) => {
    if (confirm("このノートを削除しますか？")) {
      setNotes(prev => prev.filter(n => n.id !== id));
      setView("list"); setEditNote(null);
    }
  };

  const filtered = filterType === "all" ? notes : notes.filter(n => n.type === filterType);

  const getAI = async (note) => {
    setAiLoading(true); setAiText("");
    const dt = DRINK_TYPES.find(t => t.id === note.type);
    const colorLabel = dt?.colors.find(c => c.id === note.colorId)?.label || "未選択";
    const prompt = `あなたは${dt?.label}の専門家です。以下のテイスティングノートを読んで、2〜3文で温かみのある日本語でアドバイスをください。
商品名: ${note.name||"不明"} / 場所: ${note.place||"不明"} / 価格帯: ${note.priceRange||"不明"}
液色: ${colorLabel} / 香り: ${note.aromas?.join("・")||"未記入"}
味: ${note.taste||"未記入"} / 余韻: ${note.aftertaste||"未記入"}`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      setAiText(data.content?.map(c => c.text||"").join("") || "取得できませんでした");
    } catch { setAiText("AIの取得に失敗しました。"); }
    setAiLoading(false);
  };

  // ===== 画像アップロードハンドラ =====
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setEditNote(n => ({ ...n, image: ev.target.result }));
    };
    reader.readAsDataURL(file);
    // reset so same file can be re-selected
    e.target.value = "";
  };

  // ==============================
  // STYLES
  // ==============================
  const S = {
    app: {
      minHeight: "100vh",
      background: "linear-gradient(155deg, #faf7f0 0%, #f0ede4 50%, #e8f2eb 100%)",
      fontFamily: "'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP',Georgia,serif",
    },
    paper: {
      position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
      backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 27px,rgba(180,160,120,0.07) 28px)",
    },
    header: {
      background: "rgba(255,255,255,0.78)", backdropFilter: "blur(10px)",
      borderBottom: "2px solid #d4c8aa",
      padding: "12px 18px", display: "flex", alignItems: "center",
      justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100,
    },
    logoText: { fontSize: "24px", fontWeight: "bold", color: "#2d3a2e", letterSpacing: "3px" },
    logoSub:  { fontSize: "9px",  color: "#8a7a60", letterSpacing: "3px", marginTop: "1px" },
    addBtn: {
      background: "#2d3a2e", color: "#fff", border: "none", borderRadius: "50%",
      width: "42px", height: "42px", fontSize: "22px", cursor: "pointer",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "0 2px 10px rgba(45,58,46,0.4)", transition: "transform 0.15s",
    },
    listCard: {
      background: "rgba(255,255,255,0.86)", backdropFilter: "blur(4px)",
      borderRadius: "14px", margin: "10px 14px", padding: "14px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.07), 0 0 0 1px rgba(200,190,160,0.3)",
      cursor: "pointer", position: "relative", overflow: "hidden",
      transition: "transform 0.15s, box-shadow 0.15s",
    },
    formCard: {
      background: "rgba(255,255,255,0.92)", borderRadius: "16px",
      padding: "18px", boxShadow: "0 2px 14px rgba(0,0,0,0.06)",
      marginBottom: "14px", position: "relative", overflow: "hidden",
    },
    secTitle: {
      fontSize: "11px", color: "#8a7a60", letterSpacing: "2px", marginBottom: "10px",
      borderBottom: "1px dashed #d4c8aa", paddingBottom: "6px",
    },
    input: {
      width: "100%", padding: "10px 12px", borderRadius: "8px",
      border: "1.5px solid #d4c8aa", background: "rgba(250,247,240,0.85)",
      fontFamily: "inherit", fontSize: "15px", color: "#3a2e1e", outline: "none",
      boxSizing: "border-box", marginBottom: "10px", transition: "border-color 0.2s",
    },
    saveBtn: {
      width: "100%", padding: "15px",
      background: "linear-gradient(135deg, #4a7c59, #2d3a2e)",
      color: "#fff", border: "none", borderRadius: "12px",
      fontSize: "16px", letterSpacing: "3px", cursor: "pointer",
      fontFamily: "inherit", boxShadow: "0 4px 14px rgba(45,58,46,0.35)",
      transition: "transform 0.15s",
    },
    filterBtn: (active) => ({
      padding: "6px 14px", borderRadius: "20px",
      border: active ? "none" : "1.5px solid #c8bfaa",
      background: active ? "#2d3a2e" : "rgba(255,255,255,0.7)",
      color: active ? "#fff" : "#7a6e5e",
      fontSize: "13px", cursor: "pointer", fontFamily: "inherit",
      whiteSpace: "nowrap", transition: "all 0.2s",
    }),
    backBtn: {
      background: "none", border: "none", fontSize: "22px",
      cursor: "pointer", color: "#2d3a2e", padding: "4px 8px",
    },
  };

  // ==============================
  // LIST VIEW
  // ==============================
  if (view === "list") return (
    <div style={S.app}>
      <div style={S.paper} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <header style={S.header}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {/* 茶葉ロゴ：大1枚・尖った方を上・斜め配置 */}
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* 葉本体：尖った先を左上、丸い根元を右下に向けて回転 */}
              <g transform="rotate(-35, 24, 24)">
                {/* 葉の外形（上が尖り、下が丸いしずく型） */}
                <path d="M24 6 C20 12 13 18 13 27 C13 35 18 41 24 42 C30 41 35 35 35 27 C35 18 28 12 24 6 Z"
                  fill="url(#leafGrad)" />
                {/* 中央葉脈 */}
                <path d="M24 10 C24 20 24 32 24 41"
                  stroke="#b8e0b0" strokeWidth="1.2" strokeLinecap="round" opacity="0.7"/>
                {/* 左の側脈 */}
                <path d="M24 18 C21 20 17 21 15 22" stroke="#b8e0b0" strokeWidth="0.9" strokeLinecap="round" opacity="0.55"/>
                <path d="M24 24 C21 26 17 27 14 27" stroke="#b8e0b0" strokeWidth="0.9" strokeLinecap="round" opacity="0.5"/>
                <path d="M24 30 C21 32 18 33 16 33" stroke="#b8e0b0" strokeWidth="0.8" strokeLinecap="round" opacity="0.45"/>
                {/* 右の側脈 */}
                <path d="M24 18 C27 20 31 21 33 22" stroke="#b8e0b0" strokeWidth="0.9" strokeLinecap="round" opacity="0.55"/>
                <path d="M24 24 C27 26 31 27 34 27" stroke="#b8e0b0" strokeWidth="0.9" strokeLinecap="round" opacity="0.5"/>
                <path d="M24 30 C27 32 30 33 32 33" stroke="#b8e0b0" strokeWidth="0.8" strokeLinecap="round" opacity="0.45"/>
                {/* 葉のハイライト（左上の光沢） */}
                <path d="M20 10 C18 14 16 18 16 22" stroke="#d4f0c8" strokeWidth="2" strokeLinecap="round" opacity="0.35"/>
              </g>

              <defs>
                <linearGradient id="leafGrad" x1="24" y1="6" x2="24" y2="42" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7fca5a"/>
                  <stop offset="50%" stopColor="#4a7c59"/>
                  <stop offset="100%" stopColor="#2d5a3d"/>
                </linearGradient>
              </defs>
            </svg>
            <div>
              <div style={S.logoText}>呑みログ</div>
              <div style={S.logoSub}>TASTING NOTE</div>
            </div>
          </div>
          <button style={S.addBtn}
            onClick={() => { setEditNote(emptyNote()); setView("form"); setAiText(""); }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>＋</button>
        </header>

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: "8px", padding: "14px 16px 6px", overflowX: "auto" }}>
          {[{ id: "all", label: "すべて", emoji: "📖" }, ...DRINK_TYPES].map(t => (
            <button key={t.id} style={S.filterBtn(filterType === t.id)} onClick={() => setFilterType(t.id)}>
              {t.emoji} {t.label}
            </button>
          ))}
        </div>

        {notes.length > 0 && (
          <div style={{ padding: "0 16px 4px", fontSize: "12px", color: "#9a8a70" }}>
            📝 {filtered.length}件のログ
          </div>
        )}

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "70px 20px", color: "#a09080" }}>
            {/* 緑系の手帳イラスト */}
            <div style={{ marginBottom: "16px", display: "flex", justifyContent: "center" }}>
              <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* 手帳の背表紙（影） */}
                <rect x="16" y="12" width="42" height="52" rx="5" fill="#2d5a3d" opacity="0.15"/>
                {/* 手帳の本体 */}
                <rect x="13" y="10" width="42" height="52" rx="5" fill="#4a7c59"/>
                {/* 背表紙の帯 */}
                <rect x="13" y="10" width="9" height="52" rx="5" fill="#2d5a3d"/>
                <rect x="18" y="10" width="4" height="52" fill="#2d5a3d"/>
                {/* ページ部分 */}
                <rect x="22" y="13" width="30" height="46" rx="2" fill="#faf7f0"/>
                {/* リング（スパイラル風） */}
                {[18, 26, 34, 42, 50].map((y, i) => (
                  <ellipse key={i} cx="20" cy={y} rx="3.5" ry="2.5" stroke="#f0e8d8" strokeWidth="1.5" fill="none"/>
                ))}
                {/* 茶葉デコ（小） */}
                <g transform="translate(28, 20) rotate(-20, 8, 10)">
                  <path d="M8 4 C6 7 3 10 3 14 C3 18 5.5 21 8 21 C10.5 21 13 18 13 14 C13 10 10 7 8 4Z"
                    fill="#4a7c59" opacity="0.7"/>
                  <path d="M8 6 C8 11 8 16 8 20" stroke="#9bc4a8" strokeWidth="0.8" strokeLinecap="round" opacity="0.6"/>
                </g>
                {/* 罫線 */}
                <line x1="26" y1="36" x2="48" y2="36" stroke="#d4c8aa" strokeWidth="1" strokeLinecap="round"/>
                <line x1="26" y1="42" x2="48" y2="42" stroke="#d4c8aa" strokeWidth="1" strokeLinecap="round"/>
                <line x1="26" y1="48" x2="44" y2="48" stroke="#d4c8aa" strokeWidth="1" strokeLinecap="round"/>
                {/* しおり */}
                <path d="M46 10 L46 24 L43 22 L40 24 L40 10" fill="#7fba3a" opacity="0.8"/>
              </svg>
            </div>
            <div style={{ fontSize: "17px", marginBottom: "8px", color: "#6a5e4e" }}>まだログがありません</div>
            <div style={{ fontSize: "13px" }}>＋ボタンで最初の一杯を記録しましょう</div>
          </div>
        ) : (
          <div style={{ paddingBottom: "30px" }}>
            {filtered.map(note => {
              const dt = DRINK_TYPES.find(t => t.id === note.type);
              const colorInfo = dt?.colors.find(c => c.id === note.colorId);
              const radarAxes = RADAR_AXES[note.type] || RADAR_AXES.tea;
              const hasRadar = radarAxes.some(a => (note.radar?.[a.key]||0) > 0);
              return (
                <div key={note.id} style={S.listCard}
                  onClick={() => { setEditNote({...note}); setView("detail"); setAiText(""); }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 22px rgba(0,0,0,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.07), 0 0 0 1px rgba(200,190,160,0.3)"; }}>
                  <NoteDecor />
                  <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    {/* サムネイル */}
                    {note.image ? (
                      <img src={note.image} alt="" style={{ width: "64px", height: "64px", borderRadius: "8px", objectFit: "cover", flexShrink: 0 }} />
                    ) : colorInfo ? (
                      <div style={{ width: "64px", height: "64px", borderRadius: "8px", flexShrink: 0, background: colorInfo.hex, border: "1.5px solid rgba(0,0,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                        <GlassIcon type={note.type} size={32} />
                      </div>
                    ) : (
                      <div style={{ width: "64px", height: "64px", borderRadius: "8px", flexShrink: 0, background: "rgba(220,210,190,0.3)", border: "1.5px dashed #c8bfaa", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "30px" }}>
                        {dt?.emoji}
                      </div>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                        <span style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "10px", background: `${dt?.color}22`, color: dt?.color, fontWeight: "bold" }}>
                          {dt?.emoji} {dt?.label}
                        </span>
                        <span style={{ fontSize: "11px", color: "#bbb" }}>{note.date}</span>
                      </div>
                      <div style={{ fontSize: "17px", fontWeight: "bold", color: "#2d2010", marginBottom: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {note.name || "（名称未設定）"}
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", fontSize: "11px", color: "#9a8a70", marginBottom: "3px" }}>
                        {note.producer && <span>🏭 {note.producer}</span>}
                        {note.place && <span>📍 {note.place}</span>}
                        {note.priceRange && <span>💴 {note.priceRange}</span>}
                        {note.servingStyle && (() => {
                          const s = SERVING_STYLES[note.type]?.find(x => x.id === note.servingStyle);
                          return s ? <span>{s.emoji} {s.label}</span> : null;
                        })()}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        {colorInfo && (
                          <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                            <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: colorInfo.hex, border: "1px solid rgba(0,0,0,0.15)" }} />
                            <span style={{ fontSize: "11px", color: "#8a7a60" }}>{colorInfo.label}</span>
                          </div>
                        )}
                        {note.aromas?.length > 0 && (
                          <span style={{ fontSize: "11px", color: "#9a8a70" }}>🌸 {note.aromas.slice(0,3).join("・")}{note.aromas.length > 3 ? "…" : ""}</span>
                        )}
                      </div>
                    </div>
                    {hasRadar && (
                      <div style={{ flexShrink: 0, opacity: 0.75 }}>
                        <RadarChart axes={RADAR_AXES[note.type]} values={note.radar||{}} color={dt?.color} size={60} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  // ==============================
  // DETAIL VIEW
  // ==============================
  if (view === "detail" && editNote) {
    const dt = DRINK_TYPES.find(t => t.id === editNote.type);
    const colorInfo = dt?.colors.find(c => c.id === editNote.colorId);
    const radarAxes = RADAR_AXES[editNote.type];
    const hasRadar = radarAxes.some(a => (editNote.radar?.[a.key]||0) > 0);

    return (
      <div style={S.app}>
        <div style={S.paper} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <header style={S.header}>
            <button style={S.backBtn} onClick={() => setView("list")}>←</button>
            <span style={{ fontSize: "15px", fontWeight: "bold", color: "#2d3a2e", letterSpacing: "2px" }}>テイスティングログ</span>
            <button onClick={() => { setView("form"); setAiText(""); }}
              style={{ background: "none", border: "1.5px solid #2d3a2e", color: "#2d3a2e", borderRadius: "8px", padding: "4px 12px", cursor: "pointer", fontFamily: "inherit", fontSize: "13px" }}>編集</button>
          </header>

          <div style={{ maxWidth: "480px", margin: "0 auto", padding: "16px" }}>
            {editNote.image && (
              <div style={{ borderRadius: "16px", overflow: "hidden", marginBottom: "14px", boxShadow: "0 4px 18px rgba(0,0,0,0.1)" }}>
                <img src={editNote.image} alt="" style={{ width: "100%", maxHeight: "210px", objectFit: "cover", display: "block" }} />
              </div>
            )}

            <div style={S.formCard}>
              <NoteDecor />
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "11px", padding: "3px 10px", borderRadius: "10px", background: `${dt?.color}22`, color: dt?.color, fontWeight: "bold" }}>{dt?.emoji} {dt?.label}</span>
                <span style={{ fontSize: "12px", color: "#bbb" }}>{editNote.date}</span>
              </div>
              <h2 style={{ fontSize: "22px", margin: "0 0 4px", color: "#2d2010", fontWeight: "bold" }}>{editNote.name || "（名称未設定）"}</h2>
              {editNote.producer && <p style={{ fontSize: "13px", color: "#8a7a60", margin: "0 0 8px" }}>{editNote.producer}</p>}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "12px", color: "#7a6e5e" }}>
                {editNote.place && <span>📍 {editNote.place}</span>}
                {editNote.priceRange && <span>💴 {editNote.priceRange}</span>}
                {editNote.servingStyle && (() => {
                  const s = SERVING_STYLES[editNote.type]?.find(x => x.id === editNote.servingStyle);
                  return s ? <span style={{ background: s.color+"20", color: s.color, border: `1px solid ${s.color}50`, padding: "1px 8px", borderRadius: "8px" }}>{s.emoji} {s.label} {s.sub}</span> : null;
                })()}
              </div>
              {colorInfo && (
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "10px" }}>
                  <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: colorInfo.hex, border: "1.5px solid rgba(0,0,0,0.15)" }} />
                  <span style={{ fontSize: "13px", color: "#5a4e3e" }}>{colorInfo.label}</span>
                  <span style={{ fontSize: "11px", color: "#9a8a70" }}>{colorInfo.desc}</span>
                </div>
              )}
            </div>

            {hasRadar && (
              <div style={{ ...S.formCard, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <NoteDecor />
                <div style={S.secTitle}>📊 バランスチャート</div>
                <RadarChart axes={radarAxes} values={editNote.radar||{}} color={dt?.color} size={200} />
              </div>
            )}

            {editNote.aromas?.length > 0 && (
              <div style={S.formCard}>
                <NoteDecor />
                <div style={S.secTitle}>🌸 香り</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  {editNote.aromas.map(a => (
                    <span key={a} style={{ fontSize: "12px", padding: "3px 10px", borderRadius: "16px", background: `${dt?.color}15`, color: dt?.color, border: `1px solid ${dt?.color}40` }}>{a}</span>
                  ))}
                </div>
              </div>
            )}

            {[
              { key: "taste",      label: "味わい", icon: "👅" },
              { key: "aftertaste", label: "余韻",   icon: "🌿" },
              { key: "overall",    label: "総評",   icon: "📝" },
            ].filter(f => editNote[f.key]).map(f => (
              <div key={f.key} style={S.formCard}>
                <NoteDecor />
                <div style={S.secTitle}>{f.icon} {f.label}</div>
                <p style={{ margin: 0, fontSize: "15px", lineHeight: "1.9", color: "#3a2e1e" }}>{editNote[f.key]}</p>
              </div>
            ))}

            <div style={S.formCard}>
              <NoteDecor />
              <div style={S.secTitle}>🤖 AIアドバイス</div>
              <button onClick={() => getAI(editNote)} disabled={aiLoading}
                style={{ background: "rgba(45,58,46,0.08)", border: "1.5px solid #2d3a2e", color: "#2d3a2e", padding: "8px 16px", borderRadius: "20px", cursor: "pointer", fontSize: "13px", fontFamily: "inherit" }}>
                {aiLoading ? "⏳ 分析中…" : "✨ AIに分析してもらう"}
              </button>
              {aiText && (
                <div style={{ marginTop: "10px", padding: "12px", background: "rgba(74,124,89,0.07)", borderRadius: "10px", fontSize: "14px", lineHeight: "1.85", color: "#2d5a3d", fontStyle: "italic" }}>
                  {aiText}
                </div>
              )}
            </div>

            <button onClick={() => deleteNote(editNote.id)}
              style={{ width: "100%", padding: "12px", background: "none", border: "1.5px solid #e07070", color: "#c05050", borderRadius: "12px", cursor: "pointer", fontFamily: "inherit", fontSize: "14px", marginBottom: "20px" }}>
              このログを削除する
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==============================
  // FORM VIEW
  // ==============================
  if (view === "form" && editNote) {
    const dt = DRINK_TYPES.find(t => t.id === editNote.type);
    const radarAxes = RADAR_AXES[editNote.type];
    const priceList = PRICE_RANGES[editNote.type] || PRICE_RANGES.sake;

    return (
      <div style={S.app}>
        <div style={S.paper} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <header style={S.header}>
            <button style={S.backBtn}
              onClick={() => setView(notes.find(n => n.id === editNote.id) ? "detail" : "list")}>←</button>
            <span style={{ fontSize: "15px", fontWeight: "bold", color: "#2d3a2e", letterSpacing: "2px" }}>
              {notes.find(n => n.id === editNote.id) ? "ログを編集" : "新しいログ"}
            </span>
            <div style={{ width: "40px" }} />
          </header>

          <div style={{ maxWidth: "480px", margin: "0 auto", padding: "16px" }}>

            {/* カテゴリ */}
            <div style={S.formCard}>
              <NoteDecor />
              <div style={S.secTitle}>🍵 カテゴリ</div>
              <div style={{ display: "flex", gap: "8px" }}>
                {DRINK_TYPES.map(t => (
                  <button key={t.id}
                    onClick={() => setEditNote(n => ({ ...n, type: t.id, colorId: null, aromas: [], radar: {}, priceRange: "", servingStyle: "" }))}
                    style={{
                      flex: 1, padding: "10px 4px", borderRadius: "10px",
                      border: editNote.type === t.id ? `2px solid ${t.color}` : "2px solid #d4c8aa",
                      background: editNote.type === t.id ? `${t.color}16` : "rgba(255,255,255,0.5)",
                      cursor: "pointer", fontFamily: "inherit", fontSize: "13px",
                      color: editNote.type === t.id ? t.color : "#8a7a60",
                      transition: "all 0.2s", textAlign: "center",
                    }}>
                    <div style={{ fontSize: "22px" }}>{t.emoji}</div>
                    <div>{t.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 基本情報 */}
            <div style={S.formCard}>
              <NoteDecor />
              <div style={S.secTitle}>📋 基本情報</div>
              <input style={S.input} placeholder="商品名・銘柄" value={editNote.name}
                onChange={e => setEditNote(n => ({ ...n, name: e.target.value }))} />
              <input style={S.input} placeholder="生産者・蔵元・産地" value={editNote.producer}
                onChange={e => setEditNote(n => ({ ...n, producer: e.target.value }))} />
              <input type="date" style={{ ...S.input, marginBottom: "14px" }} value={editNote.date}
                onChange={e => setEditNote(n => ({ ...n, date: e.target.value }))} />

              {/* 呑み方 */}
              <div style={{ ...S.secTitle, marginTop: "4px" }}>
                {editNote.type === "tea" ? "🌡️ 淹れ方・温度" : editNote.type === "sake" ? "🍶 飲み方・温度" : "🥃 飲み方"}
              </div>
              <ServingStylePicker
                drinkType={editNote.type}
                value={editNote.servingStyle || ""}
                onChange={v => setEditNote(n => ({ ...n, servingStyle: v }))}
              />
              <div style={{ height: "14px" }} />

              {/* 価格帯 */}
              <div style={S.secTitle}>💴 価格帯</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "14px" }}>
                {priceList.map(p => (
                  <span key={p} onClick={() => setEditNote(n => ({ ...n, priceRange: n.priceRange === p ? "" : p }))}
                    style={{
                      fontSize: "12px", padding: "5px 11px", borderRadius: "14px",
                      border: editNote.priceRange === p ? "1.5px solid #2d3a2e" : "1.5px solid #d4c8aa",
                      background: editNote.priceRange === p ? "#e8f0e8" : "rgba(255,255,255,0.6)",
                      color: editNote.priceRange === p ? "#2d3a2e" : "#6a5e4e",
                      cursor: "pointer", userSelect: "none",
                      fontFamily: "'Hiragino Mincho ProN','Yu Mincho',serif",
                      transition: "all 0.12s",
                    }}>
                    {p}
                  </span>
                ))}
              </div>

              {/* 場所 */}
              <div style={S.secTitle}>📍 呑んだ場所</div>
              <PlacePicker value={editNote.place} onChange={v => setEditNote(n => ({ ...n, place: v }))} />
            </div>

            {/* 📷 画像 */}
            <div style={S.formCard}>
              <NoteDecor />
              <div style={S.secTitle}>📷 画像（ラベル・茶袋・商品写真）</div>
              {editNote.image ? (
                <div style={{ position: "relative" }}>
                  <img src={editNote.image} alt=""
                    style={{ width: "100%", borderRadius: "10px", maxHeight: "170px", objectFit: "cover", display: "block" }} />
                  <button
                    onClick={() => setEditNote(n => ({ ...n, image: null }))}
                    style={{ position: "absolute", top: "8px", right: "8px", background: "rgba(0,0,0,0.55)", color: "#fff", border: "none", borderRadius: "50%", width: "28px", height: "28px", cursor: "pointer", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    ×
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  style={{ border: "2px dashed #c8bfaa", borderRadius: "10px", padding: "24px 20px", textAlign: "center", cursor: "pointer", color: "#9a8a70", background: "rgba(250,247,240,0.5)", transition: "border-color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#4a7c59"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#c8bfaa"}>
                  <div style={{ fontSize: "32px", marginBottom: "8px" }}>📸</div>
                  <div style={{ fontSize: "14px", fontWeight: "bold", marginBottom: "4px" }}>タップして画像を追加</div>
                  <div style={{ fontSize: "11px", opacity: 0.7 }}>ラベル・茶袋・ボトルの写真など</div>
                </div>
              )}
              {/* ファイル入力 - displayなしでrefで制御 */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ position: "absolute", width: "1px", height: "1px", opacity: 0, overflow: "hidden" }}
                onChange={handleImageUpload}
              />
            </div>

            {/* 🎨 カラーホイール */}
            <div style={S.formCard}>
              <NoteDecor />
              <div style={S.secTitle}>🎨 {editNote.type === "tea" ? "水色（すいしょく）" : "液色"}を選ぶ</div>
              <ColorPicker colors={dt?.colors||[]} selected={editNote.colorId}
                onSelect={id => setEditNote(n => ({ ...n, colorId: id }))} />
              {editNote.colorId && (() => {
                const c = dt?.colors.find(x => x.id === editNote.colorId);
                return c ? (
                  <div style={{ marginTop: "10px", padding: "6px 12px", borderRadius: "8px", background: c.hex+"40", fontSize: "12px", color: "#5a4e3e" }}>
                    <b>{c.label}</b> — {c.desc}
                  </div>
                ) : null;
              })()}
            </div>

            {/* 🌸 フレーバーホイール */}
            <div style={S.formCard}>
              <NoteDecor />
              <div style={S.secTitle}>🌸 香りを選ぶ（カテゴリをタップして展開）</div>
              <AromaWheel
                aromaData={dt?.aromas||[]}
                selected={editNote.aromas||[]}
                onToggle={term => setEditNote(n => ({
                  ...n, aromas: n.aromas.includes(term) ? n.aromas.filter(x => x !== term) : [...n.aromas, term]
                }))}
                accentColor={dt?.color||"#4a7c59"}
              />
            </div>

            {/* 📊 レーダーチャート */}
            <div style={S.formCard}>
              <NoteDecor />
              <div style={S.secTitle}>📊 バランスチャート（● をタップで1〜5評価）</div>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
                <RadarChart
                  axes={radarAxes}
                  values={editNote.radar||{}}
                  onChange={(key, val) => {
                    const cur = editNote.radar?.[key]||0;
                    setEditNote(n => ({ ...n, radar: { ...n.radar, [key]: cur === val ? 0 : val } }));
                  }}
                  color={dt?.color}
                  size={220}
                />
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
                {radarAxes.map(a => (
                  <div key={a.key} style={{ textAlign: "center", fontSize: "12px", color: "#7a6e5e" }}>
                    {a.label}：<span style={{ color: dt?.color, fontWeight: "bold" }}>
                      {editNote.radar?.[a.key] ? "★".repeat(editNote.radar[a.key]) : "—"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 📝 テイスティングメモ（ワンタップ＋自由記述） */}
            <div style={S.formCard}>
              <NoteDecor />
              <div style={S.secTitle}>📝 テイスティングメモ</div>

              <div style={{ fontSize: "12px", color: "#8a7a60", marginBottom: "6px", marginTop: "2px" }}>👅 味わい</div>
              <QuickMemoField
                fieldKey="taste" drinkType={editNote.type}
                value={editNote.taste}
                onChange={v => setEditNote(n => ({ ...n, taste: v }))}
                placeholder="味わいの特徴を入力、またはタグをタップ"
              />

              <div style={{ fontSize: "12px", color: "#8a7a60", marginBottom: "6px" }}>🌿 余韻・後味</div>
              <QuickMemoField
                fieldKey="aftertaste" drinkType={editNote.type}
                value={editNote.aftertaste}
                onChange={v => setEditNote(n => ({ ...n, aftertaste: v }))}
                placeholder="余韻の長さや特徴"
              />

              <div style={{ fontSize: "12px", color: "#8a7a60", marginBottom: "6px" }}>📋 総評・感想</div>
              <QuickMemoField
                fieldKey="overall" drinkType={editNote.type}
                value={editNote.overall}
                onChange={v => setEditNote(n => ({ ...n, overall: v }))}
                placeholder="感想・合う食べ物・おすすめの飲み方など"
              />
            </div>

            <button style={S.saveBtn} onClick={() => saveNote(editNote)}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
              onMouseLeave={e => e.currentTarget.style.transform = ""}>
              ✦ ログを保存する ✦
            </button>
            <div style={{ height: "36px" }} />
          </div>
        </div>
      </div>
    );
  }

  return null;
}
