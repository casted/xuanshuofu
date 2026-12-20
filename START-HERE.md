# Xuanshuo Fu 个人主页部署说明

目标网址为 [https://casted.github.io/xuanshuofu/](https://casted.github.io/xuanshuofu/)。仓库名和网站路径已经配置好。

## 首次上传

1. 如果还没有仓库，登录 GitHub 后[创建仓库](https://github.com/new)。Owner 选择 `casted`，Repository name 填 `xuanshuofu`，选择 Public。可以勾选 Add README。使用现有仓库时跳过这一步。
2. 在 GitHub Desktop 选择 File → Clone repository，克隆 `casted/xuanshuofu`。已经克隆过可直接打开本地仓库。
3. 把这份 ZIP 解压到一个空目录。将解压后与 `_config.yml` 同级的全部文件和文件夹复制到仓库根目录，保留仓库本身的 `.git` 目录。如果仓库里只有新建时自动生成的 README，可以用随包版本覆盖。不要把旧版模板、压缩包或外层文件夹一起上传。
4. 确认复制了隐藏目录 `.github`，其中应有 `workflows/deploy.yml`。macOS 按 Command + Shift + . 显示隐藏项目。Windows 在资源管理器选择“查看 → 显示 → 隐藏的项目”。上传前确认愿意公开 `assets/orbit/CV.pdf` 中的个人信息。
5. 回到 GitHub Desktop，检查变更列表。填写 Summary，例如 `Publish homepage`，点击 Commit to main，再点击 Push origin。
6. 打开 [Actions](https://github.com/casted/xuanshuofu/actions)，等 Deploy site 成功。然后在 [Settings → Pages](https://github.com/casted/xuanshuofu/settings/pages) 将 Source 设为 Deploy from a branch，选择 `gh-pages` 和 `/ (root)`，点击 Save。首次设置后，无需反复设置。
7. 等待 Pages 部署完成，访问首页，检查论文筛选、头像、星云背景和 CV 下载。

## 常见问题

- 看不到 Deploy site 时，检查仓库根目录是否有 `.github/workflows/deploy.yml`，并确认该仓库已启用 GitHub Actions。
- 找不到 `gh-pages` 时，查看 Deploy site 是否已成功。需要重新触发时，在 Actions → Deploy site → Run workflow 中选 `main`。
- 工作流已声明写入发布分支所需的 `contents: write` 权限。若最后一步返回 403，查看 Settings → Actions → General 中的权限及分支保护规则。
- 项目网址包含 `/xuanshuofu/`。第一次保存 Pages 设置后，请等 Pages 的部署任务显示绿色对勾再访问。

## 更新内容

- 星云首页及首页论文列表在 `_pages/orbit.html`。原生论文页由 `_bibliography/papers.bib` 生成，供下载的副本为 `assets/orbit/papers.bib`。新增论文时同步更新这三处。
- CV 下载文件位于 `assets/orbit/CV.pdf`。独立简历页使用 `_pages/cv.md` 和 `_data/cv.yml`。独立个人介绍页为 `_pages/about.md`。
- 编辑源码后提交到 `main`，推送即可自动更新。直接修改 `gh-pages` 的文件会在下一次构建时被覆盖。
