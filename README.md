# power-dsh

> **优雅克制，专注实效。让你的 dsh 更顺手、更高效。**\
> *Minimal, elegant, yet deeply powerful. Making your dsh effortless and efficient.*

`power-dsh` 是独立社区维护的 dsh 增强插件，显示名、包名与仓库名一致。

<img src="docs/images/0.0.1/settings.webp" alt="power-dsh 管理页" width="560">

## 功能清单

| 分类 | 功能 |
| --- | --- |
| 通用 | 任务通知 |
| 界面 | 自定义壁纸、首页鲸鱼动画、快捷推理等级切换、外观快捷切换、显示版本号、侧边栏独立页面、会话搜索增强（弹窗内搜索标题与正文） |
| 功能 | 第三方网页搜索（Tavily／Firecrawl／TinyFish／Exa 免费额度）、历史对话检索（实验性）、自动化任务模型 |
| 管理 | 全局指令、技能管理（查看、启停、导入、删除非内置技能）、MCP 管理、工作区管理、归档、使用统计 |
| 精简 | 停用官方登录与模型接入、停用官方搜索、停用官方反馈与遥测、停用 Todo 工具、停用 Plan 模式、停用 Goal 模式 |
| 其他 | 界面刷新、重启应用、屏蔽双击重命名 |

各项增强在 **设置 → power-dsh** 独立开关，默认关闭；插件开关仅从设置界面操作，手动更新入口始终显示。「界面」中的「侧边栏独立页面」开启后，将全局指令、技能、MCP、工作区、归档、使用统计从设置侧栏移至主侧栏的独立页面，「管理」开关、设置侧栏入口和独立页导航均采用此顺序。宽屏使用左侧导航、窄屏使用顶部原生分段导航，均显示图标与文字；全部设置与壁纸仍从设置入口调整。

「通用」最后的「插件版本」设置行显示当前 power-dsh 版本，可手动检查更新：通过本机 Git 读取远端标签并核对正式 Release，确认后由支持公开更新接口的插件市场处理安装，成功后按需提供重启或刷新入口。任务通知用一个选项选择从不、未聚焦或始终提醒，选择框左侧的铃铛图标可发送测试通知。

开启「自动化任务模型」后，从设置侧栏同名页面为已创建的任务指定模型和思考深度，适用于每次新建会话或首次新建后复用的任务；已有会话沿用自身模型。开启「首页鲸鱼动画」后，点击空白首页的输入框或按 Tab 键切到输入框即可播放，两次播放至少间隔 10 秒。两项均由插件实现，无需修改或重装 DSH。

## 安装

power-dsh 是独立社区维护的 DSH 桌面插件。

**桌面版**：在插件市场搜索 **power-dsh** 安装；也可打开 DSH **插件**页 → **添加插件** → 输入以下来源。安装后启用，进入 **设置 → power-dsh** 开启功能。

```text
github:mewcoder/power-dsh
```

也可以安装 Release 提供的预构建包 `power-dsh.tgz`。市场条目使用最新正式 Release 的同名附件；发布后在市场刷新并检查更新即可获取新版本，现有本地链接或固定来源不会自动切换。

**命令行安装**（已装 DSH CLI）：

```sh
dsh plugin --profile desktop add github:mewcoder/power-dsh
```

桌面应用自行管理 `desktop` 配置档，优先使用插件管理器；`dsh web` 使用独立的 `web` 配置档，需另行安装。详见[安装说明](docs/development.md#安装与使用)。

## 要求

DSH `>=0.2.0-rc.1 <0.4.0-0`，Node.js `>=22`。最低已测基线为 `0.2.0-rc.1`，桌面实测到 `0.3.0-rc.1`，自动化任务模型已适配 `0.3.0-rc.4` 的目录接口。各版本、平台与功能的验证范围见[兼容说明](docs/compatibility.md)。

## 更新记录

具体变化见[更新日志](CHANGELOG.md)与[版本发布记录](https://github.com/mewcoder/power-dsh/releases)。

## 文档与贡献

[文档索引](docs/README.md)汇总产品、界面、架构与各项功能说明。参与开发先读[开发指南](docs/development.md)，按流程检查工作区、实现与验证；AI 协作者从[协作入口](AGENTS.md)开始。版本发布与市场收录见[发布与升级](docs/releasing.md)。

## 链接

[GitHub](https://github.com/mewcoder/power-dsh) · [问题反馈](https://github.com/mewcoder/power-dsh/issues)
