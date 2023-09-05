import useTheme from "@/Hook/common/useTheme";
import {useCallback, useMemo} from "react";

interface IAvatarProps {
  className?: string;
  image?: string;
  width?: number;
  height?: number;
  rounded?: boolean;
  onClick?: () => void;
}
const Avatar = (props: IAvatarProps) => {
  const {theme} = useTheme();
  const {className = "", image = "", width = 32, height = 32, rounded = false, onClick} = props;
  const imageStyle = useMemo(() => {
    return {
      height: height + "px",
      width: width + "px",
    };
  }, [width, height]);
  const isDarkTheme = useMemo(() => {
    return theme === "dark";
  }, [theme]);
  const handleClick = useCallback(() => {
    onClick && onClick();
  }, [onClick]);

  const lightIcon = (width: number, height: number) => {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_9964_80134)">
          <rect width="64" height="64" rx="32" fill="#F3F4F6" />
          <path
            d="M64 55.9839V64.0026H0V56.0132C3.72253 51.0385 8.55442 47.0008 14.1114 44.2214C19.6685 41.442 25.7973 39.9974 32.0107 40.0026C45.088 40.0026 56.704 46.2799 64 55.9839ZM42.672 23.9999C42.672 26.8289 41.5482 29.542 39.5478 31.5424C37.5474 33.5428 34.8343 34.6666 32.0053 34.6666C29.1764 34.6666 26.4632 33.5428 24.4629 31.5424C22.4625 29.542 21.3387 26.8289 21.3387 23.9999C21.3387 21.1709 22.4625 18.4578 24.4629 16.4574C26.4632 14.4571 29.1764 13.3333 32.0053 13.3333C34.8343 13.3333 37.5474 14.4571 39.5478 16.4574C41.5482 18.4578 42.672 21.1709 42.672 23.9999Z"
            fill="#D1D5DB"
          />
        </g>
        <defs>
          <clipPath id="clip0_9964_80134">
            <rect width="64" height="64" rx="32" fill="white" />
          </clipPath>
        </defs>
      </svg>
    );
  };

  const darkIcon = (width: number, height: number) => {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_9964_80135)">
          <rect width="64" height="64" rx="32" fill="#1F2937" />
          <path
            d="M64 55.9839V64.0026H0V56.0132C3.72253 51.0385 8.55442 47.0008 14.1114 44.2214C19.6685 41.442 25.7973 39.9974 32.0107 40.0026C45.088 40.0026 56.704 46.2799 64 55.9839ZM42.672 23.9999C42.672 26.8289 41.5482 29.542 39.5478 31.5424C37.5474 33.5428 34.8343 34.6666 32.0053 34.6666C29.1764 34.6666 26.4632 33.5428 24.4629 31.5424C22.4625 29.542 21.3387 26.8289 21.3387 23.9999C21.3387 21.1709 22.4625 18.4578 24.4629 16.4574C26.4632 14.4571 29.1764 13.3333 32.0053 13.3333C34.8343 13.3333 37.5474 14.4571 39.5478 16.4574C41.5482 18.4578 42.672 21.1709 42.672 23.9999Z"
            fill="#4B5563"
          />
        </g>
        <defs>
          <clipPath id="clip0_9964_80135">
            <rect width="64" height="64" rx="32" fill="white" />
          </clipPath>
        </defs>
      </svg>
    );
  };

  return (
    <div style={imageStyle} className="flex-shrink-0" onClick={handleClick}>
      {image ? (
        <img
          className={`inline-block object-cover w-full h-full ${
            rounded ? "rounded-full" : "rounded-sm"
          } ${className}`}
          src={image}
          alt="avatar"
        />
      ) : isDarkTheme ? (
        darkIcon(width, height)
      ) : (
        lightIcon(width, height)
      )}
    </div>
  );
};

export default Avatar;
