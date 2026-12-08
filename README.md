# 纪元时代（Age of Epochs）

《纪元时代》是一款免费的开源即时战略游戏。你可以在本机带领村民采集资源、建造城镇、升级时代，并训练军队与电脑对战。

[反馈中文版问题](https://github.com/xintq/aoe/issues)

<img width="800" height="580" alt="纪元时代原版封面" src="logo.jpg" />

## 运行中文版

在项目目录中启动本地服务器：

```bash
uv run --isolated python -m http.server 8765 --bind 127.0.0.1
```

用浏览器打开 [简体中文版](http://127.0.0.1:8765/)。初次游玩可以从主菜单进入“新手教程”，通过四节课程学习行军、采集、训练和研究科技。也可以直接打开[经典界面](http://127.0.0.1:8765/classic.html)或[场景编辑器](http://127.0.0.1:8765/editor.html)。

服务器只监听本机。游戏脚本、地图素材和字体均随项目提供，可在断网时游玩。

## 继续单人游戏

游戏会在当前浏览器保留最近两份单人自动存档。回到同一网站，在主菜单找到“继续上次对局”和保存时间即可接着玩。普通界面与经典界面共用进度。跨设备或长期保留进度时，可在对局菜单选择“保存”，再到另一台设备用“读取存档”打开 JSON 文件。

读取旧的多人存档时，会从房主的城镇继续单人对局，其他原真人城镇交由电脑控制。原存档文件仍可留作备份。

## 本地配置

两个游戏入口共用 [js/site-config.js](js/site-config.js)，默认以单人模式运行。

| 配置项 | 用途 |
|---|---|
| `multiplayerEnabled` | 默认为 `false`，关闭建房、加入房间和联机恢复。 |
| `publicGameUrl` / `turnEndpoint` | 预留的邀请入口和中继凭据服务地址，均为空。 |
| `goatCounterEndpoint` | 可选的 GoatCounter 计数端点，填写自己站点的完整 `/count` 地址。默认留空，页面不会加载统计脚本。 |

## 开发验证

每个拉取请求和对 `main` 的推送都会运行游戏回归测试，并在 Windows Edge 上分别以 125% 和 150% 显示缩放检查界面。联机协议的回归测试在测试机内的浏览器之间进行。

## 致谢

感谢参与测试并提供反馈的 Jeremy Ilagan、Orr Ashenberg、Jordan Hoff 和 Qing Feng。

## 许可证

本游戏采用自由软件基金会发布的 GNU 通用公共许可证（GPL）第 2 版。你可以依据第 2 版或自行选择的任何后续版本重新分发或修改本游戏。项目不提供任何担保，包括对适销性或特定用途适用性的默示担保。完整条款请参阅 [LICENSE](LICENSE)。

## 关于本项目

本中文版基于 [Age of Epochs](https://github.com/sokrypton/aoe)。本游戏由爱好者制作，灵感来自经典即时战略游戏。Microsoft、Xbox Game Studios、Ensemble Studios 及《帝国时代》系列均未参与制作或为本项目背书。
