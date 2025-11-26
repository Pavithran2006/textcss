import React, { useState } from "react";
import "./App.css";

function randomColor() {
  return (
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0")
  );
}

function App() {
  const [text, setText] = useState("Hello, TextFX.css!");
  const [color1, setColor1] = useState("#f97316");
  const [color2, setColor2] = useState("#22c55e");
  const [angle, setAngle] = useState(45);
  const [fontSize, setFontSize] = useState(48);

  const [strokeWidth, setStrokeWidth] = useState(1);
  const [strokeColor, setStrokeColor] = useState("#000000");

  const [shadowX, setShadowX] = useState(0);
  const [shadowY, setShadowY] = useState(0);
  const [shadowBlur, setShadowBlur] = useState(16);
  const [shadowColor, setShadowColor] = useState("#f97316");

  const [fontFamily, setFontFamily] = useState("system");
  const [bgMode, setBgMode] = useState("dark");

  // Derived values
  const gradient = `linear-gradient(${angle}deg, ${color1}, ${color2})`;

  let fontFamilyCSS =
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  if (fontFamily === "serif") {
    fontFamilyCSS = "serif";
  } else if (fontFamily !== "system") {
    fontFamilyCSS = fontFamily;
  }

  let textShadowCSS = "none";
  if (shadowBlur > 0 || shadowX !== 0 || shadowY !== 0) {
    textShadowCSS = `${shadowX}px ${shadowY}px ${shadowBlur}px ${shadowColor}`;
  }

  const previewTextStyle = {
    fontSize: `${fontSize}px`,
    fontFamily: fontFamilyCSS,
    fontWeight: 800,
    backgroundImage: gradient,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    WebkitTextStroke:
      strokeWidth > 0 ? `${strokeWidth}px ${strokeColor}` : "0px transparent",
    textShadow: textShadowCSS,
  };

  const previewAreaStyle = (() => {
    if (bgMode === "dark") {
      return {
        background:
          "radial-gradient(circle at top left, #020617, #000000)",
      };
    }
    if (bgMode === "light") {
      return {
        background:
          "radial-gradient(circle at top left, #f3f4f6, #e5e7eb)",
      };
    }
    return {
      background:
        "linear-gradient(135deg, #0f172a, #1d283a, #0b1120)",
    };
  })();

  // Generated CSS string
  const cssString = [
    ".textfx {",
    `  font-size: ${fontSize}px;`,
    `  font-family: ${fontFamilyCSS};`,
    "  font-weight: 800;",
    `  background-image: ${gradient};`,
    "  -webkit-background-clip: text;",
    "  background-clip: text;",
    "  -webkit-text-fill-color: transparent;",
    strokeWidth > 0
      ? `  -webkit-text-stroke: ${strokeWidth}px ${strokeColor};`
      : null,
    textShadowCSS !== "none" ? `  text-shadow: ${textShadowCSS};` : null,
    "}",
  ]
    .filter(Boolean)
    .join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cssString);
      alert("CSS copied to clipboard!");
    } catch (err) {
      alert("Could not copy. Please select and copy manually.");
    }
  };

  const handleRandomize = () => {
    const randomFontSizes = [32, 40, 48, 56, 64, 72];
    const randomSize =
      randomFontSizes[Math.floor(Math.random() * randomFontSizes.length)];

    setColor1(randomColor());
    setColor2(randomColor());
    setAngle(Math.floor(Math.random() * 360));
    setFontSize(randomSize);
    setStrokeWidth(Math.floor(Math.random() * 4)); // 0–3
    setStrokeColor(randomColor());
    setShadowX(0);
    setShadowY(0);
    setShadowBlur(12 + Math.floor(Math.random() * 16));
    setShadowColor(color1);

    const fontOptions = ["system", "serif", "'Poppins', sans-serif", "'Georgia', serif", "'Courier New', monospace"];
    setFontFamily(
      fontOptions[Math.floor(Math.random() * fontOptions.length)]
    );
  };

  return (
    <div className="app-root">
      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        <h1>TextFX.css</h1>
        <div className="subtitle">
          Gradient + stroke + glow CSS text generator.
        </div>

        <div className="field">
          <label htmlFor="textInput">Text</label>
          <input
            id="textInput"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Gradient colors</label>
          <div className="row">
            <input
              type="color"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
            />
            <input
              type="color"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="angle">
            Gradient angle: <span>{angle}°</span>
          </label>
          <input
            id="angle"
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
          />
        </div>

        <div className="field">
          <label htmlFor="fontSize">
            Font size: <span>{fontSize}px</span>
          </label>
          <input
            id="fontSize"
            type="range"
            min="24"
            max="96"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
          />
        </div>

        <div className="field">
          <label>Stroke</label>
          <div className="row">
            <input
              type="number"
              min="0"
              max="10"
              value={strokeWidth}
              onChange={(e) => setStrokeWidth(Number(e.target.value))}
            />
            <input
              type="color"
              value={strokeColor}
              onChange={(e) => setStrokeColor(e.target.value)}
            />
          </div>
          <div className="small">
            Width (px) and color. Set 0 for no stroke.
          </div>
        </div>

        <div className="field">
          <label>Shadow (glow)</label>
          <div className="row">
            <input
              type="number"
              value={shadowX}
              onChange={(e) => setShadowX(Number(e.target.value))}
            />
            <input
              type="number"
              value={shadowY}
              onChange={(e) => setShadowY(Number(e.target.value))}
            />
          </div>
          <div className="row" style={{ marginTop: 6 }}>
            <input
              type="number"
              value={shadowBlur}
              onChange={(e) => setShadowBlur(Number(e.target.value))}
            />
            <input
              type="color"
              value={shadowColor}
              onChange={(e) => setShadowColor(e.target.value)}
            />
          </div>
          <div className="small">
            X, Y, blur, color. Set blur to 0 to remove.
          </div>
        </div>

        <div className="field">
          <label htmlFor="fontFamily">Font family</label>
          <select
            id="fontFamily"
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value)}
          >
            <option value="system">System default</option>
            <option value="serif">Serif</option>
            <option value="'Poppins', sans-serif">Poppins (fallback)</option>
            <option value="'Georgia', serif">Georgia</option>
            <option value="'Courier New', monospace">Courier New</option>
          </select>
        </div>
      </div>

      {/* MAIN AREA */}
      <div className="main">
        <div className="preview-box">
          <div className="preview-header">
            <span>Preview</span>
            <div className="background-toggle">
              <div
                className={
                  "bg-pill" + (bgMode === "dark" ? " active" : "")
                }
                onClick={() => setBgMode("dark")}
              >
                Dark
              </div>
              <div
                className={
                  "bg-pill" + (bgMode === "light" ? " active" : "")
                }
                onClick={() => setBgMode("light")}
              >
                Light
              </div>
              <div
                className={
                  "bg-pill" + (bgMode === "gradient" ? " active" : "")
                }
                onClick={() => setBgMode("gradient")}
              >
                Gradient
              </div>
            </div>
          </div>

          <div className="preview-area" style={previewAreaStyle}>
            <h2 className="preview-text" style={previewTextStyle}>
              {text || "Hello, TextFX.css!"}
            </h2>
          </div>
        </div>

        <div className="code-box">
          <div className="code-header">
            <span>Generated CSS (.textfx)</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn secondary" onClick={handleRandomize}>
                Randomize
              </button>
              <button className="btn" onClick={handleCopy}>
                Copy CSS
              </button>
            </div>
          </div>
          <textarea value={cssString} readOnly />
        </div>
      </div>
    </div>
  );
}

export default App;
