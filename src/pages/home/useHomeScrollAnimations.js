import { useTransform } from "framer-motion";

const BREAKPOINTS = [590, 640, 768, 1024, 1280];

const HOME_TRANSFORMS = [
  {
    videoElem: { range: [0.68, 1], output: [0, -25] },
    leftImageX: { range: [0.86, 1], output: [0, -30] },
    leftImageY: { range: [0.86, 1], output: [0, -30] },
    rightImageX: { range: [0.86, 1], output: [0, 15] },
    rightImageY: { range: [0.86, 1], output: [0, -15] },
  },
  {
    videoElem: { range: [0.69, 1], output: [0, -30] },
    leftImageX: { range: [0.87, 1], output: [0, -30] },
    leftImageY: { range: [0.87, 1], output: [0, -30] },
    rightImageX: { range: [0.87, 1], output: [0, 25] },
    rightImageY: { range: [0.87, 1], output: [0, -25] },
  },
  {
    videoElem: { range: [0.72, 1], output: [0, -35] },
    leftImageX: { range: [0.87, 1], output: [0, -30] },
    leftImageY: { range: [0.87, 1], output: [0, -30] },
    rightImageX: { range: [0.87, 1], output: [0, 30] },
    rightImageY: { range: [0.87, 1], output: [0, -30] },
  },
  {
    videoElem: { range: [0.73, 0.92], output: [80, -80] },
    leftImageX: { range: [0.87, 1], output: [0, -30] },
    leftImageY: { range: [0.87, 1], output: [0, -30] },
    rightImageX: { range: [0.87, 1], output: [0, 30] },
    rightImageY: { range: [0.87, 1], output: [0, -30] },
  },
  {
    videoElem: { range: [0.75, 0.94], output: [100, -100] },
    leftImageX: { range: [0.87, 1], output: [0, -50] },
    leftImageY: { range: [0.87, 1], output: [0, -50] },
    rightImageX: { range: [0.87, 1], output: [0, 50] },
    rightImageY: { range: [0.87, 1], output: [0, -50] },
  },
  {
    videoElem: { range: [0.76, 0.97], output: [150, -150] },
    leftImageX: { range: [0.87, 1], output: [0, -60] },
    leftImageY: { range: [0.87, 1], output: [0, -60] },
    rightImageX: { range: [0.87, 1], output: [0, 60] },
    rightImageY: { range: [0.87, 1], output: [0, -60] },
  },
];

const breakpointIndex = (width) => {
  const index = BREAKPOINTS.findIndex((max) => width < max);
  return index === -1 ? BREAKPOINTS.length : index;
};

export const useHomeScrollAnimations = (scroll, width) => {
  const config = HOME_TRANSFORMS[breakpointIndex(width)];

  return {
    videoElem: useTransform(scroll, config.videoElem.range, config.videoElem.output),
    leftImageX: useTransform(scroll, config.leftImageX.range, config.leftImageX.output),
    leftImageY: useTransform(scroll, config.leftImageY.range, config.leftImageY.output),
    rightImageX: useTransform(scroll, config.rightImageX.range, config.rightImageX.output),
    rightImageY: useTransform(scroll, config.rightImageY.range, config.rightImageY.output),
  };
};
