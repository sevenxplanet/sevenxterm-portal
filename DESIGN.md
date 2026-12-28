---
name: SevenXterm Portal
description: 深墨绿底、薄荷青光标与居中的 SSH 工作窗口
colors:
  mint: "#2bf8cb"
  ink: "#010d0d"
  panel: "#071818"
  line: "#24403e"
  text: "#f5f8f8"
  muted: "#adbfbe"
typography:
  display:
    fontFamily: '"Segoe UI", "PingFang SC", "Microsoft YaHei UI", sans-serif'
    fontSize: "clamp(46px, 4.3vw, 66px)"
    fontWeight: 700
    lineHeight: 1.26
    letterSpacing: "0.045em"
  headline:
    fontSize: "clamp(26px, 2.48vw, 38px)"
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: '"Segoe UI", "PingFang SC", "Microsoft YaHei UI", sans-serif'
    lineHeight: 1.65
  code:
    fontFamily: "Consolas, monospace"
    fontSize: "0.86em"
    lineHeight: 1.5
rounded:
  button: "0.56em"
  capture: "12px"
  dialog: "14px"
spacing:
  frame: "clamp(8px, 0.78vw, 12px)"
  section: "clamp(52px, 5.2vw, 84px)"
components:
  button-primary:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.45em 1.5em"
  button-platform:
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    padding: "0.45em 1.5em"
  demo-shortcut:
    textColor: "{colors.text}"
    padding: "0 0.75em"
  demo-shortcut-selected:
    textColor: "{colors.mint}"
  pager:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    size: "44px"
    rounded: "50%"
  feature-toggle:
    textColor: "{colors.text}"
    padding: "1.12em 0"
---

# Design System: SevenXterm Portal

## Overview

**居中的 SSH 工作窗口**

深墨绿底上，青绿色山形线条从两侧延伸，给居中的白色标题和下载按钮留出空间。标题末尾的静态光标呼应下方终端。

首屏默认展示 SSH 会话列表和命令输出。访客可以切换任务、放大截图，再查看功能说明或选择安装包。

- 原有品牌图标与单行中文标题
- 五个图文入口与宽幅实景截图

## Colors

薄荷青（`mint`）标记下载、当前选项、链接和键盘焦点。墨绿底（`ink`）衬托白色正文（`text`）与灰绿说明（`muted`）。翻页按钮和预览窗用稍亮的底色（`panel`），功能行与平台栏用细线（`line`）分隔。

## Typography

标题与正文共用系统无衬线字体。功能说明采用较宽的行距（1.75），仅按键和命令用等宽字体。宽度不超过 760px 时，主标题字号为 `min(8.25vw, 46px)`，字距为 0.065em。

桌面导航、顶部下载按钮与首屏实景入口使用 `clamp(15px, 1.11vw, 16px)`。首屏副标题与操作按钮的字号为 `clamp(16px, 1.25vw, 18px)`，按钮最小高度为 `clamp(48px, 3.65vw, 54px)`。

## Layout

- 内容居中，宽度取 86.7% 和 1340px 中的较小值。视口宽度不超过 1120px 时改为 91%。
- 桌面功能区左侧说明占 40%，右侧截图占 55%。宽度不超过 960px 时，截图跟在说明下方。
- 宽度不超过 760px 时，顶部导航收起，五个预览入口改为上图下文，三栏下载区改为单列。主图始终靠上裁切，宽高比从 2∶1 调至 1.56∶1。

## Elevation & Depth

主图边框有一圈青色微光和向下的柔影。功能区和下载区靠分隔线划分层次，预览窗使用深色遮罩。

## Shapes

主图外框圆角为内边距的两倍，手机上内边距为 6px。下载按钮为圆角矩形，翻页和关闭按钮为圆形。

## Components

- **下载**　主按钮优先推荐当前平台的安装包，无匹配时跳至下载中心。“其他平台”展开系统列表。无可用安装包时显示“暂未提供下载”。
- **实景预览**　五个入口直达主要任务，翻页按钮可循环浏览全部七张图。支持左右方向键、Home 和 End。选中项加粗并显示 3px 下划线。
- **图片预览**　点击截图打开预览，再次点击切换原始尺寸。按 Esc 关闭并返回原焦点。
- **功能目录**　每组同时展开一项，支持上下方向键切换，链接可直接定位到具体功能。
- **操作反馈**　键盘焦点使用外偏 4px 的 3px 薄荷青轮廓。启用减少动态效果时关闭过渡。

## Do's and Don'ts

### Do:

- **Do** 沿用 portal/icon.png 作为品牌与站点图标。
- **Do** 保留截图来源说明、演示数据标注和明文协议提示。

### Don't:

- **Don't** 用装饰遮挡会话列表或命令输出。
- **Don't** 在清单为空时虚构版本号或下载链接。
