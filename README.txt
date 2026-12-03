汉字树 Hanzi Tree
正式目标：https://cecilia495.github.io/hsk-hanzi-tree/
源码：https://github.com/cecilia495/hsk-hanzi-tree

3088汉字、11000词条、21560关联，完整保留V27数据。无登录、无后台、无AI API。
范围下拉框联动；7–9合并等级；全部重置等级；搜索汉字、词语、拼音与英文；
每页40字；展开词表按需生成；显示开关与单项揭示；中英文切换。
本地使用：python3 -m http.server 8765，然后打开http://localhost:8765。
检查数据：python3 scripts/validate.py。构建：python3 scripts/build.py。
字体：设备KaiTi优先、拼音STKaiti优先，OFL霞鹜文楷网页子集备用。
数据、来源声明、Unicode许可与OFL许可证均随构建发布。
使用者已明确批准公开发布；第三方数据许可证据状态详见THIRD-PARTY-NOTICES.txt，
该批准不被描述为已取得CTI专项许可。英文释义非官方译文。
修改数据须按id审校，不合并同形词；原V27哈希校验会阻止未审查的数据变更。
旧含中易字体的原HTML和旧Git历史不上传。
