# 纪元时代（Age of Epochs）

《纪元时代》是一款免费的开源即时战略游戏。你可以带领村民采集资源、建造城镇、升级时代，也可以训练军队，与电脑或其他玩家对战。

<img width="800" height="580" alt="纪元时代原版封面" src="logo.jpg" />

## 运行中文版

在项目目录中启动本地服务器：

```bash
uv run --isolated python -m http.server 8765 --bind 127.0.0.1
```

用浏览器打开 [简体中文版](http://127.0.0.1:8765/)。初次游玩可以从主菜单进入“新手教程”，通过四节课程学习行军、采集、训练和研究科技。也可以直接打开[经典界面](http://127.0.0.1:8765/classic.html)或[场景编辑器](http://127.0.0.1:8765/editor.html)。

原版在线游戏由上游项目提供。[Age of Epochs 官网](https://ageofepochs.com)

## 致谢

感谢参与测试并提供反馈的 Jeremy Ilagan、Orr Ashenberg、Jordan Hoff 和 Qing Feng。

## 许可证

本游戏采用自由软件基金会发布的 GNU 通用公共许可证（GPL）第 2 版。你可以依据第 2 版或自行选择的任何后续版本重新分发或修改本游戏。项目不提供任何担保，包括对适销性或特定用途适用性的默示担保。完整条款请参阅 [LICENSE](LICENSE)。

## 关于本项目

本游戏由爱好者制作，灵感来自经典即时战略游戏。Microsoft、Xbox Game Studios、Ensemble Studios 及《帝国时代》系列均未参与制作或为本项目背书。欢迎向[上游 GitHub 仓库](https://github.com/sokrypton/aoe)提交反馈和问题报告。
