import {useState, useEffect, useCallback, useMemo} from "react";
import {useTranslation} from "react-i18next";

const TypewriterBanner = () => {
  const {t, i18n} = useTranslation();
  const [displayText, setDisplayText] = useState<string[]>(["", ""]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);

  // 获取当前语言和翻译内容
  const language = i18n.language;
  const text1 = t("home.text_1");
  const text2 = t("home.text_2");
  const text2_1 = t("home.text_2_1");

  // 缓存完整文本内容
  const fullText = useMemo(
    () => [text1, `${text2}RealFlow${text2_1}`],
    [language, text1, text2, text2_1],
  ); // 依赖语言和具体文案

  // 计算文本分段位置
  const splitIndex = text2.length;
  const splitIndex2 = splitIndex + "RealFlow".length;

  // 重置动画状态
  const resetAnimation = useCallback(() => {
    setDisplayText(["", ""]);
    setCurrentIndex(0);
    setCurrentLine(0);
  }, []);

  // 监听语言变化重置动画
  useEffect(() => {
    resetAnimation();
  }, [language, resetAnimation]); // 只监听语言变化

  // 打字效果核心逻辑
  const typeNextCharacter = useCallback(() => {
    if (currentLine >= fullText.length) return;

    const currentLineText = fullText[currentLine];

    if (currentIndex < currentLineText.length) {
      setDisplayText((prev) => {
        const newDisplay = [...prev];
        newDisplay[currentLine] = currentLineText.substring(0, currentIndex + 1);
        return newDisplay;
      });
      setCurrentIndex((prev) => prev + 1);
    } else {
      if (currentLine < fullText.length - 1) {
        setCurrentLine((prev) => prev + 1);
        setCurrentIndex(0);
      }
    }
  }, [currentIndex, currentLine, fullText]);

  // 运行动画
  useEffect(() => {
    const timer = setTimeout(typeNextCharacter, 70);
    return () => clearTimeout(timer);
  }, [typeNextCharacter]);

  return (
    <div className="w-full flex items-center flex-1 h-full pt-9 text-white lg:text-[60px] max-lg:text-[40px] font-normal leading-tight">
      <div>
        {/* 第一行 */}
        <span>{displayText[0]}</span>
        {displayText[1].length > 0 && <br />}

        {/* 第二行 */}
        <span>
          {/* 基础文本 */}
          {displayText[1].substring(0, splitIndex)}

          {/* 高亮部分 */}
          {displayText[1].length > splitIndex && (
            <span className="text-[#3594FF]">
              {displayText[1].substring(splitIndex, splitIndex2)}
            </span>
          )}

          {/* 后续文本 */}
          {displayText[1].length > splitIndex2 && (
            <span>{displayText[1].substring(splitIndex2)}</span>
          )}
        </span>

        {/* 智能光标 */}
        <span
          className="ml-1 border-r-2 border-white animate-blink"
          style={{
            visibility:
              currentLine === fullText.length - 1 && currentIndex === fullText[1].length
                ? "hidden"
                : "visible",
          }}
        ></span>
      </div>
    </div>
  );
};

export default TypewriterBanner;
