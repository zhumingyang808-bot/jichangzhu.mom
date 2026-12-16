---
title: "终端 Git、npm 与 Python 不走代理：环境变量与系统代理的区别"
description: "解析为什么桌面客户端已开启系统代理、终端里的 git clone、npm install、pip 与 curl 依然超时，提供环境变量配置与 TUN 接管方案。"
category: "troubleshoot"
categoryLabel: "故障排查"
publishedAt: "2026-12-15"
updatedAt: "2026-12-15"
featured: false
minChars: 3500
keywords:
  - "终端代理"
  - "Git代理"
  - "环境变量"
  - "npm与pip代理"
  - "系统代理区别"
faqs:
  - q: "为什么浏览器已经能流畅访问 GitHub，在终端里执行 git clone 却还是超时或被重置？"
    a: "浏览器主动读取了操作系统的“系统代理（System Proxy）”设置，而命令行终端（PowerShell、Bash、Zsh）和 Git、curl、Python 等 CLI 工具默认不会读取系统代理。它们需要依靠终端环境变量（http_proxy/https_proxy）、工具自身的代理配置，或开启客户端 TUN 虚拟网卡模式才能走代理。"
  - q: "Git 配置了 http.proxy 之后，为什么通过 git@github.com SSH 协议拉取代码还是走不了代理？"
    a: "http.proxy 和 https.proxy 只对 https:// 开头的 Git 仓库地址有效；对于 git@github.com 开头的 SSH 协议，走的是 22 端口的 SSH 隧道，需要在 ~/.ssh/config 中配置 ProxyCommand（或使用 443 端口的 SSH），或者直接开启客户端 TUN 模式。"
  - q: "在终端里设置 export http_proxy 后，怎么查看当前是否真的生效了？"
    a: "可以在终端运行 curl -I https://www.google.com 或查看代理客户端的“连接（Connections）”日志列表，如果能看到 curl 或 git 发起的连接记录且返回 HTTP 200，说明终端流量已成功经过代理。"
  - q: "配置了永久终端代理环境变量，以后关闭代理客户端时会出现什么问题？"
    a: "如果环境变量长期写死指向 127.0.0.1:7897，一旦退出代理客户端，终端里访问任何网络（包括国内镜像源）都会因为连接不上本地代理端口而报错。因此更推荐按需在当前会话临时注入，或写快捷 alias 函数一键开关。"
---

对于开发者和科研人员来说，最常遇到的割裂体验莫过于：Chrome 浏览器已经流畅打开了 GitHub、HuggingFace 和 PyPI 官网，但切回终端窗口敲下 `git clone`、`npm install`、`pip install` 或者 `curl` 下载模型权重时，进度条却纹丝不动，半分钟后直接甩出一句 `Failed to connect to github.com port 443: Timed out`。

这并不是你的机场节点不稳定，也不是浏览器偏心。根本原因在于**图形界面的“系统代理”和命令行终端的“环境变量”属于两套完全独立、互不自动同步的网络体系**。

## 一、症状特征

这类故障在开发与命令行场景中表现高度一致：

1. **浏览器通、终端不通**：同一台电脑上，浏览器访问海外代码库或文档秒开，终端里的 `git`、`curl`、`wget`、`pip`、`npm`、`docker` 全部超时或报 `Connection reset by peer`。
2. **仅特定命令失效**：有时 `curl` 通了但 `git@github.com`（SSH 方式）依然卡死；或者 `npm` 走代理了但 `pip` 依然直连报错。
3. **关闭代理后终端反而彻底断连**：曾照着网上的教程改过配置文件，结果只要不开代理软件，连国内的 Gitee 或阿里云镜像也一并报错 `Connection refused`。

## 二、快速定位顺序

定位终端不走代理的问题，只需按以下 3 步核对：

1. **第一步：确认代理客户端实际监听的混合端口（Mixed Port）**（例如 Clash Verge Rev 默认是 `7897`，Clash for Windows 旧习惯是 `7890`，v2rayN 默认 HTTP 端口是 `10809`）。
2. **第二步：检查终端当前会话是否注入了代理环境变量，或者客户端是否已开启 TUN 模式**。
3. **第三步：针对特殊协议（Git SSH 协议、Docker 守护进程、WSL2 子系统）做单独适配**。

## 三、逐项排查步骤

### 1. 方案一：临时或快捷开关终端环境变量（最通用、无副作用）

绝大多数跨平台 CLI 工具（`curl`、`pip`、`npm`、`conda`、`go`、`huggingface-cli` 等）都会主动检查进程环境变量 `http_proxy`、`https_proxy` 和 `all_proxy`（注意部分 Linux/macOS 工具区分大小写，习惯同时设置小写与大写）。

假设你的客户端混合端口为 **`7897`**（可在 [Windows Clash Verge Rev](/articles/windows-clash-verge-rev-guide/) 或 macOS 客户端主界面查看确认）：

- **Windows PowerShell（当前窗口临时生效）**：
  ```powershell
  $env:http_proxy="http://127.0.0.1:7897"
  $env:https_proxy="http://127.0.0.1:7897"
  ```
  取消代理：
  ```powershell
  Remove-Item Env:http_proxy
  Remove-Item Env:https_proxy
  ```

- **Windows CMD（当前窗口临时生效）**：
  ```cmd
  set http_proxy=http://127.0.0.1:7897
  set https_proxy=http://127.0.0.1:7897
  ```

- **macOS / Linux（Zsh 或 Bash，当前窗口临时生效）**：
  ```bash
  export http_proxy=http://127.0.0.1:7897
  export https_proxy=http://127.0.0.1:7897
  export all_proxy=socks5://127.0.0.1:7897
  ```
  建议在 `~/.zshrc` 或 `~/.bashrc` 里写成两个简短的 `alias` 函数（如 `proxy_on` 与 `proxy_off`），需要拉代码时敲一下 `proxy_on`，不用时敲 `proxy_off`，避免平时关闭客户端后终端报错。更多 Linux 终端与守护进程配置可参考 [Linux 桌面与终端代理配置指南](/articles/linux-cli-proxy-and-mihomo-service/)。

### 2. 方案二：直接开启 TUN 模式（省去所有命令行配置）

如果你不想每次打开终端都敲一遍环境变量，也不想逐个折腾不同工具的配置文件，最彻底的办法是在桌面客户端中直接开启 **TUN 虚拟网卡模式**。

开启 TUN 模式后，所有终端命令行发出的 TCP/UDP 数据包都会在操作系统底层被虚拟网卡接管，然后交由客户端的规则引擎自动分流（GitHub 走节点、国内镜像站走直连），无论工具支不支持环境变量都能直接生效。如果开启 TUN 时遇到权限或网卡报错，可先按 [TUN 虚拟网卡模式开启失败排查指南](/articles/tun-mode-fail-on-windows-macos/) 处理。

### 3. 针对 Git（HTTPS 与 SSH 两种协议）的专项配置

即便没有设置全局环境变量，Git 也支持自身独立配置代理，但务必分清你用的是 `https://` 还是 `git@`（SSH）地址：

- **HTTPS 协议（`https://github.com/...`）**：
  在终端执行：
  ```bash
  git config --global http.https://github.com.proxy http://127.0.0.1:7897
  ```
  这里专门只对 `github.com` 生效，不会影响你拉取公司内网或国内 Gitee 仓库！如需取消，执行 `git config --global --unset http.https://github.com.proxy`。

- **SSH 协议（`git@github.com:...`）**：
  SSH 协议**完全无视** `http_proxy` 环境变量和 `git config http.proxy`。必须编辑用户目录下的 `~/.ssh/config` 文件（没有则新建），添加如下段落：
  - macOS / Linux（使用 `nc`）：
    ```text
    Host github.com
      User git
      ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
    ```
  - Windows Git Bash（使用 Git 自带的 `connect.exe`）：
    ```text
    Host github.com
      User git
      ProxyCommand connect -S 127.0.0.1:7897 %h %p
    ```

### 4. 针对 npm、Yarn、pip 与 WSL2 的常见坑点

- **npm / pnpm / Yarn**：
  现代 Node 包管理器除了读取环境变量外，如果曾手动写死过 `npm config set proxy ...`，可能会覆盖环境变量导致端口对不上。排查命令：
  ```bash
  npm config get proxy
  npm config get https-proxy
  ```
  如果不用的旧端口残留在里面，执行 `npm config delete proxy` 和 `npm config delete https-proxy` 清理即可。
- **Python `pip` 与 `requests` 库**：
  `pip` 会读取 `http_proxy` / `https_proxy`，也可以在单次安装时直接指定 `--proxy http://127.0.0.1:7897`。注意：如果你在环境变量中写了 `all_proxy=socks5://...`，而当前 Python 环境未安装 `PySocks`（`socksio`）依赖，部分 Python 脚本会报 `Missing dependencies for SOCKS support`。此时把 `all_proxy` 删掉，只保留 `http_proxy` 和 `https_proxy` 为 `http://127.0.0.1:7897` 即可解决（混合端口原生同时支持 HTTP 代理与 SOCKS5）。
- **Windows WSL2（Ubuntu 等子系统）**：
  WSL2 运行在独立虚拟网络中，在 WSL2 终端里写 `127.0.0.1` 指向的是 WSL 自己，而不是 Windows 宿主机！必须先在桌面客户端开启 **“允许局域网连接（Allow LAN）”**，并在 WSL2 中开启镜像网络模式（Windows 11 推荐在 `.wslconfig` 中设置 `networkingMode=mirrored`），或将代理地址指向 Windows 宿主机 IP，才能打通通信。

## 四、验证成功标志

配置完成后，通过以下三项测试确认终端代理已真正打通：

1. 执行 `curl -I https://www.google.com`（或 `curl -I https://github.com`），能够在 1–2 秒内返回 `HTTP/1.1 200 OK` 或 `HTTP/2 200` 响应头，且在客户端的“连接（Connections）”面板里能看到对应的域名访问记录。
2. 执行 `git ls-remote https://github.com/torvalds/linux.git HEAD` 或 `ssh -T git@github.com`（SSH 用户），能够正常握手返回仓库 HEAD 哈希或 `Hi <username>! You've successfully authenticated`。
3. 在国内开发环境中（如 `pip` 使用清华/阿里源，或访问内网 GitLab），确认规则分流或局部域名代理未导致国内请求出错。关于开发者日常多场景分流配置，也可进一步参考 [开发者与远程办公场景优化](/articles/developer-remote-work-ai-ide-proxy/)，并结合[工具页](/tools/)核对日常套餐流量消耗。

## 五、进阶场景：Docker、VS Code Remote 与 AI CLI 工具的代理接管

除了基础的 `git`、`npm` 和 `pip`，现代研发工作流中还有三类高频工具经常因为“不读终端环境变量”而让人抓狂，需要单独处理。

### 1. Docker 拉取镜像超时（`docker pull` 不走终端环境变量）

很多开发者在终端设置了 `export https_proxy=...` 后直接执行 `docker pull`，发现依然超时。这是因为 `docker` 命令本身只是一个客户端 CLI，真正负责联网下载镜像的是后台常驻的系统守护进程 `dockerd`。`dockerd` 根本看不到你在当前普通终端会话里设置的环境变量！

- **Linux 下修复方法**：
  需要为 systemd 管理的 `docker.service` 创建环境变量配置文件 `/etc/systemd/system/docker.service.d/http-proxy.conf`：
  ```ini
  [Service]
  Environment="HTTP_PROXY=http://127.0.0.1:7897"
  Environment="HTTPS_PROXY=http://127.0.0.1:7897"
  Environment="NO_PROXY=localhost,127.0.0.1,.aliyuncs.com,.mirror.aliyuncs.com"
  ```
  保存后执行 `sudo systemctl daemon-reload && sudo systemctl restart docker` 即可生效。
- **Windows / macOS（Docker Desktop）**：
  无需改配置文件，直接打开 Docker Desktop 图形界面 -> `Settings` -> `Resources` -> `Proxies`，打开 Manual proxy configuration，在 HTTP 和 HTTPS 栏填入 `http://127.0.0.1:7897`（如果开启了客户端的“允许局域网连接”，也可使用 `http://host.docker.internal:7897`），点击 Apply & Restart 即可。

### 2. VS Code / Cursor 等 AI IDE 与远端插件下载

在使用 VS Code、Cursor 或 Windsurf 等现代开发工具时，界面本身基于 Electron（Chromium），通常会读取系统代理；但当你连接远程 SSH 服务器（Remote-SSH）并在远端安装插件、或者 IDE 后台调用独立语言服务器（Language Server）和模型补全接口时，如果远端服务器位于海外或受限网络，或者本地子进程未继承系统代理，就会出现插件下载转圈、代码补全连接超时。

- **解决思路**：
  1. 在 IDE 设置中搜索 `http.proxy`，确认是否留空（继承系统代理）或手动填入 `http://127.0.0.1:7897`，同时确保 `http.proxySupport` 为 `override` 或 `on`。
  2. 如果同时使用桌面代理客户端的 **TUN 虚拟网卡模式**，本地 IDE 的所有子进程和语言服务器流量都会在系统网络层被统一接管，比逐个配置 `http.proxy` 更彻底。
  3. 针对依赖特定地区 IP 的 AI 编程助手接口（如 Claude、Gemini、OpenAI API），记得在机场策略组中避开受限地区节点（如部分接口不支持香港节点），选择日本、新加坡或美国低延迟专线节点（例如[快狸](/brands/kuaili/)提供的日/新/美多地区 IEPL 专线），避免因为出口地区不对导致返回 403 或权限拒绝。

### 3. 设置 `NO_PROXY` 防止内网与国内源被误代理

一旦在终端配置了 `http_proxy` 与 `https_proxy`，所有支持环境变量的命令行工具都会无条件把请求发给代理客户端。如果此时你的代理客户端处于“全局模式”，或者你正在访问公司内部 `192.168.x.x` 的私有 GitLab、测试环境 API，请求绕一圈代理不仅慢，还可能直接连不上内网地址。

因此，在设置终端代理环境变量时，强烈建议同步加上 **`no_proxy`**（以及大写的 `NO_PROXY`）：

```bash
export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local,.cn"
```

这样既能保证海外开源仓库与包管理器顺畅走代理，又能让本地回环地址、局域网服务和国内常规镜像站直接走本地物理网络，不经代理客户端中转，兼顾开发效率与套餐流量节约。

## 六、其他高频开发工具链（Homebrew、Go、Cargo、HuggingFace）的代理要点

除了前端与 Python 生态，日常开发和科研中还有几类命令行工具在代理配置上各有细节需要注意：

1. **macOS Homebrew（`brew install` / `brew update`）**：
   Homebrew 底层主要调用系统的 `curl` 和 `git` 进行源码与二进制包拉取，因此它完全遵循终端环境变量 `http_proxy`、`https_proxy` 和 `all_proxy`。需要注意的是，如果你把 `all_proxy` 设成了 `socks5://...` 而部分旧版脚本不兼容 SOCKS5，建议仅设置 `export http_proxy=http://127.0.0.1:7897` 与 `export https_proxy=http://127.0.0.1:7897` 即可，混合端口对 HTTP 代理协议的兼容性最稳妥。
2. **Go 语言模块拉取（`go get` / `go mod tidy`）**：
   Go 工具链除了读取 `http_proxy` / `https_proxy` 外，还可以配合 `GOPROXY` 环境变量使用（国内环境通常配置国内公共镜像或私有代理）。当需要直接从海外私有仓库或 GitHub 拉取最新未缓存的模块时，开启终端代理环境变量或打开客户端 TUN 模式，同时在 `GOPRIVATE` 中排除公司内网域名，即可避免验证校验超时。
3. **Rust Cargo（`cargo build` / `cargo install`）**：
   Cargo 更新 crates.io 索引和下载依赖包时，除了读取系统环境变量外，也支持在 `~/.cargo/config.toml` 的 `[http]` 段落中设置 `proxy = "http://127.0.0.1:7897"`。如果遇到稀疏索引（sparse index）或 Git 协议拉取卡死，在 `config.toml` 中配合 `[net] git-fetch-with-cli = true` 让 Cargo 调用系统配置好代理的 `git` 可执行文件，通常比内置 libgit2 更稳定。
4. **AI 模型与数据集下载（`huggingface-cli` / `pip` / `uv` / `conda`）**：
   现代 Python 包管理器 `uv` 以及深度学习常用工具 `huggingface-cli`、`datasets` 在底层基于 `reqwest` 或 `requests` 库发起 HTTPS 请求，完全识别 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量。在下载动辄数十 GB 的模型权重前，务必先在客户端检查节点倍率与剩余套餐流量（例如确认走的是 1 倍倍率节点，参考[流量单位与损耗计算](/articles/bandwidth-mbps-vs-download-mbs/)及[流量异常审计指南](/articles/traffic-drained-unexpectedly-audit/)），避免因为大文件下载一次性耗尽月度配额。
5. **警惕“混合使用国内镜像源与终端代理”引发的证书或限速异常**：
   如果你已经在 `npm`、`pip` 或 `conda` 里把源改成了国内镜像站（如清华源、阿里源），同时又在终端全局开启了代理环境变量，那么数据包就会变成“本地电脑 -> 机场香港/美国节点 -> 国内清华源”的绕远路状态，不仅白白消耗机场流量，有时还会被国内镜像站识别为海外 IP 而触发降速或拦截。因此，**使用国内镜像源时请关闭终端代理环境变量（或把镜像站域名加入 `NO_PROXY`），拉取海外官方源时再开启终端代理**，两者分清边界才能既快又省流量。

## 七、终端代理排障速查清单

当某条命令依然报超时或连接失败时，按以下四项逐一核对：

1. **端口核对**：在客户端主界面确认当前监听的混合端口数字（如 `7897`、`7890` 或 `10808`），执行 `echo $env:https_proxy`（PowerShell）或 `echo $https_proxy`（Bash/Zsh）确认一字不差。
2. **协议核对**：优先使用 `http://127.0.0.1:<混合端口>`，避免在不支持 SOCKS 的工具中强塞 `socks5://` 导致依赖报错。
3. **软件覆盖核对**：检查 `git config --list` 或 `npm config list` 里是否残留着几年前写死的旧端口，覆盖了当前终端环境变量。
4. **终极兜底**：如果工具本身完全无视环境变量（如部分闭源编译器、游戏引擎更新器或容器守护进程），直接开启桌面客户端的 **TUN 模式**，并在客户端连接面板确认该进程流量已正常经规则转发。
5. **SSL 证书报错排查**：在终端配置好代理后，如果部分命令行工具不再报超时，而是报 `SSL certificate problem` 或 `unable to verify the first certificate`，通常说明当前网络环境下存在企业安全审计中间件插手了 HTTPS 证书、或者本地电脑系统时间严重不准，亦或是旧版工具自带的根证书库过期。此时应先核对系统时间是否准确，并检查是否在全局环境变量里误注入了不安全的自签名证书路径，切忌为了图省事长期开启关闭 SSL 校验的危险参数，以免给代码拉取和包安装带来中间人篡改隐患。若需在 Linux 服务器无桌面环境下长期维护代理服务，可参考 [Linux 桌面与终端代理配置指南](/articles/linux-cli-proxy-and-mihomo-service/) 进行标准化守护进程部署。
6. **定期清理过期配置并区分开发与日常通道**：随着开发项目增多，电脑里很容易残留早年测试留下的环境变量、Git 全局代理项或包管理器缓存配置。每当更换新的桌面代理客户端或修改监听端口后，花两分钟检查一遍终端环境与包管理器全局配置，确保端口号、协议类型与 `NO_PROXY` 例外列表保持最新一致，就能让命令行工具链始终与浏览器保持同样顺畅的访问体验。对于同时在多台开发机、容器与虚拟子系统之间切换的工程师而言，把快捷代理开关脚本纳入个人配置文件并配合客户端连接日志随时验证，是提升日常研发效率最省心的做法，也能有效避免误代理国内源带来的额外流量开销，让代码拉取、依赖安装与模型下载始终保持高效稳定，真正实现图形界面与命令行工具链的一致畅通，减少重复排查带来的时间损耗与工作流中断。

## 常见问题解答（FAQ）

**1. 为什么浏览器已经能流畅访问 GitHub，在终端里执行 git clone 却还是超时或被重置？**
浏览器主动读取了操作系统的“系统代理（System Proxy）”设置，而命令行终端（PowerShell、Bash、Zsh）和 Git、curl、Python 等 CLI 工具默认不会读取系统代理。它们需要依靠终端环境变量（`http_proxy`/`https_proxy`）、工具自身的代理配置，或开启客户端 TUN 虚拟网卡模式才能走代理。

**2. Git 配置了 http.proxy 之后，为什么通过 git@github.com SSH 协议拉取代码还是走不了代理？**
`http.proxy` 和 `https.proxy` 只对 `https://` 开头的 Git 仓库地址有效；对于 `git@github.com` 开头的 SSH 协议，走的是 22 端口的 SSH 隧道，需要在 `~/.ssh/config` 中配置 `ProxyCommand`（或使用 443 端口的 SSH），或者直接开启客户端 TUN 模式。

**3. 在终端里设置 export http_proxy 后，怎么查看当前是否真的生效了？**
可以在终端运行 `curl -I https://www.google.com` 或查看代理客户端的“连接（Connections）”日志列表，如果能看到 `curl` 或 `git` 发起的连接记录且返回 HTTP 200，说明终端流量已成功经过代理。

**4. 配置了永久终端代理环境变量，以后关闭代理客户端时会出现什么问题？**
如果环境变量长期写死指向 `127.0.0.1:7897`，一旦退出代理客户端，终端里访问任何网络（包括国内镜像源）都会因为连接不上本地代理端口而报错。因此更推荐按需在当前会话临时注入，或写快捷 `alias` 函数一键开关。
