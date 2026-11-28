# 个人学术主页（Jekyll · 中英双语）

al-folio 风格的轻量 Jekyll 学术主页：简介、新闻动态、论文发表，支持中英文一键切换、深浅色模式、手机自适应。

## 改成你自己的内容

| 要改什么 | 文件 |
|---|---|
| 姓名、单位、邮箱、Google Scholar 等链接 | `_config.yml` |
| 个人简介、研究方向标签 | `index.html`（`<div class="bio zh">` 和 `<div class="bio en">` 两段） |
| 新闻动态 | `_data/news.yml` |
| 论文列表 | `_data/publications.yml`（字段说明见文件开头注释） |
| 头像 | 把照片放到 `assets/img/`，再改 `_config.yml` 里的 `avatar` |
| 简历 PDF | 放到 `assets/pdf/cv.pdf`，取消 `_config.yml` 中 `cv_pdf` 那行的注释 |
| 主题色 | `assets/css/main.css` 顶部的 `--accent` |

双语写法：任何地方用 `<span class="zh">中文</span><span class="en">English</span>`，切换按钮会自动显示对应语言。

## 本地预览

需要 Homebrew 版 Ruby（macOS 自带的 2.6 太旧）。项目路径含中文，需设置 UTF-8：

```bash
export PATH=/opt/homebrew/opt/ruby/bin:$PATH LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8
bundle install
bundle exec jekyll serve --livereload --force_polling
```

然后打开 http://127.0.0.1:4000 ，保存文件后页面会自动刷新（修改 `_config.yml` 需重启）。

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库，名字为 `<你的用户名>.github.io`（网址即 `https://<用户名>.github.io`）
2. 推送代码：
   ```bash
   git add . && git commit -m "init site"
   git branch -M main
   git remote add origin https://github.com/<用户名>/<用户名>.github.io.git
   git push -u origin main
   ```
3. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**
4. 等待 Actions 跑完（约 1 分钟），网站即上线。之后每次 push 都会自动更新。
