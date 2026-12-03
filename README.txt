汉字树 Hanzi Tree — 发布准备版

独立仓库：https://github.com/cecilia495/hsk-hanzi-tree
目标 Pages：https://cecilia495.github.io/hsk-hanzi-tree/
状态：源码已准备；完整大纲数据库再分发权限待确认，目标网址不是已上线声明。

保留原有界面与全部功能。完整数据仅在本地 data/hsk.json，未修改任何词条。
本地预览：python3 -m http.server 8765，然后打开 http://localhost:8765。
学习用法：等级下拉框联动筛选；全部重置等级；搜索字词、拼音和英文；每页40字；
展开词表按需渲染；三类显示开关与单项揭示；中英文界面切换。

字体：本机 KaiTi/楷体优先；拼音 STKaiti/华文楷体优先；缺字或未安装时使用
随网站托管的霞鹜文楷网页子集。全部3088字和拼音声调已检查，无缺字。
完整 OFL 与 Unicode 许可位于 licenses/，来源说明见 THIRD-PARTY-NOTICES.txt。
原含中易字体的HTML已经移出网站目录，保留在相邻 private-source-archive 本地档案。
旧本地Git历史和旧交付包不能上传；公开仓库只使用本次清理后的文件清单。

验证：python3 scripts/validate.py（标准库）。
公开构建：python3 scripts/build.py，缺少基础大纲授权证据时主动终止。
仅本地QA：python3 scripts/build.py --local-preview，不代表允许公开部署。
浏览器测试：npm install --no-save playwright；本机安装Chrome；启动服务器后
node scripts/browser-test.cjs。可设置BASE_URL测试/hsk-hanzi-tree/子路径及将来的正式网址。

数据升级按词条id编辑，不合并同形词；修改后须审查差异并更新受审版本的哈希基线。
本次V27的SHA-256保持524229f5000c066ba8f9f9e07cb143dfae35f080d7f2b90ed3e894671c723b6e。
