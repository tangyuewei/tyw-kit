(function () {
  'use strict';

  // 国内镜像加速目录：仅收录公开可核验的镜像站/云厂商地址；所有配置只生成不执行。
  const CATALOG = {
    maven: {
      labelZh: 'Maven 依赖仓库', labelEn: 'Maven repository',
      mirrors: [
        { id: 'aliyunmaven', nameZh: '阿里云公共仓库', nameEn: 'Aliyun Public', url: 'https://maven.aliyun.com/repository/public', noteZh: '覆盖最广，推荐首选', noteEn: 'Broadest coverage, recommended' },
        { id: 'huaweicloud', nameZh: '华为云 Maven', nameEn: 'Huawei Cloud Maven', url: 'https://repo.huaweicloud.com/repository/maven/', noteZh: '华为云与鲲鹏环境优选', noteEn: 'Preferred on Huawei Cloud / Kunpeng' },
        { id: 'tencentcloud', nameZh: '腾讯云 Maven', nameEn: 'Tencent Cloud Maven', url: 'https://mirrors.cloud.tencent.com/nexus/repository/maven-public/', noteZh: '华南节点与腾讯云内网较快', noteEn: 'Fast on Tencent Cloud networks' },
        { id: 'tuna', nameZh: '清华 TUNA', nameEn: 'TUNA Mirror', url: 'https://mirrors.tuna.tsinghua.edu.cn/maven-central/', noteZh: '高校镜像，教育网优势', noteEn: 'University mirror, good on CERNET' },
        { id: 'ustc', nameZh: '中科大 USTC', nameEn: 'USTC Mirror', url: 'https://mirrors.ustc.edu.cn/maven-central/', noteZh: '高校镜像，可作备选', noteEn: 'University mirror, fallback' }
      ]
    },
    npm: {
      labelZh: 'npm registry', labelEn: 'npm registry',
      mirrors: [
        { id: 'npmmirror', nameZh: '淘宝 / 阿里云 npmmirror', nameEn: 'npmmirror (Alibaba)', url: 'https://registry.npmmirror.com', noteZh: '同步快，社区兼容性最好', noteEn: 'Fast sync, widest compatibility' },
        { id: 'tencentcloud', nameZh: '腾讯云 npm', nameEn: 'Tencent Cloud npm', url: 'https://mirrors.cloud.tencent.com/npm/', noteZh: '腾讯云内网推荐', noteEn: 'Recommended on Tencent Cloud' },
        { id: 'huaweicloud', nameZh: '华为云 npm', nameEn: 'Huawei Cloud npm', url: 'https://repo.huaweicloud.com/repository/npm/', noteZh: '华为云与政企环境推荐', noteEn: 'Good for Huawei Cloud / enterprise' },
        { id: 'netease', nameZh: '网易云 npm', nameEn: 'NetEase npm', url: 'https://mirrors.163.com/npm/', noteZh: '老牌镜像，可作备选', noteEn: 'Established mirror, fallback' },
        { id: 'aliyun', nameZh: '阿里云 npm', nameEn: 'Aliyun npm', url: 'https://npm.aliyun.com', noteZh: '与 npmmirror 同源，可作备选', noteEn: 'Same upstream as npmmirror, fallback' }
      ]
    },
    nodejs: {
      labelZh: 'Node.js 二进制发行包', labelEn: 'Node.js binaries',
      mirrors: [
        { id: 'npmmirror', nameZh: 'npmmirror Node 镜像', nameEn: 'npmmirror Node', url: 'https://npmmirror.com/mirrors/node/', noteZh: '同步及时，nvm / nvm-windows 均可用', noteEn: 'Timely sync, works with nvm and nvm-windows' },
        { id: 'huaweicloud', nameZh: '华为云 Node.js', nameEn: 'Huawei Cloud Node.js', url: 'https://mirrors.huaweicloud.com/nodejs/', noteZh: '企业级可用性', noteEn: 'Enterprise-grade availability' },
        { id: 'tencentcloud', nameZh: '腾讯云 Node.js', nameEn: 'Tencent Cloud Node.js', url: 'https://mirrors.cloud.tencent.com/nodejs-release/', noteZh: '腾讯云环境推荐', noteEn: 'Recommended on Tencent Cloud' },
        { id: 'tuna', nameZh: '清华 TUNA', nameEn: 'TUNA Mirror', url: 'https://mirrors.tuna.tsinghua.edu.cn/nodejs-release/', noteZh: '教育网与公网骨干连通性好', noteEn: 'Good connectivity on CERNET' },
        { id: 'bfsu', nameZh: '北外 BFSU', nameEn: 'BFSU Mirror', url: 'https://mirrors.bfsu.edu.cn/nodejs-release/', noteZh: '华北地区备选', noteEn: 'Fallback for northern China' }
      ]
    },
    docker: {
      labelZh: 'Docker Hub 拉取加速', labelEn: 'Docker Hub pull accelerator',
      mirrors: [
        { id: 'xuanyuan', nameZh: '轩辕镜像（免费版）', nameEn: 'Xuanyuan (free)', url: 'https://docker.xuanyuan.me', noteZh: '公益加速，多源容灾首选', noteEn: 'Public accelerator, use with fallbacks' },
        { id: '1ms', nameZh: '毫秒镜像', nameEn: '1ms.run Mirror', url: 'https://docker.1ms.run', noteZh: '无需登录，NAS 兼容性好', noteEn: 'No sign-in, good NAS compatibility' },
        { id: 'daocloud', nameZh: 'DaoCloud', nameEn: 'DaoCloud', url: 'https://docker.m.daocloud.io', noteZh: '老牌公益源，高峰期限流', noteEn: 'Long-running public source, may throttle' },
        { id: 'atomhub', nameZh: 'AtomHub 开放原子', nameEn: 'AtomHub (OpenAtom)', url: 'https://atomhub.openatom.cn', noteZh: '官方公益，仅基础可信镜像', noteEn: 'Official public source, base images only' },
        { id: 'tencent-internal', nameZh: '腾讯云内网加速器', nameEn: 'Tencent Cloud internal', url: 'https://mirror.ccs.tencentyun.com', noteZh: '仅腾讯云 CVM 内网可用', noteEn: 'Tencent Cloud CVM internal network only' },
        { id: 'aliyun-dedicated', nameZh: '阿里云专属加速器', nameEn: 'Aliyun dedicated', url: 'https://xxxxxxxx.mirror.aliyuncs.com', noteZh: '需登录控制台获取专属地址', noteEn: 'Get your own URL from the Aliyun console' }
      ]
    },
    pip: {
      labelZh: 'Python PyPI', labelEn: 'Python PyPI',
      mirrors: [
        { id: 'tuna', nameZh: '清华 PyPI', nameEn: 'TUNA PyPI', url: 'https://pypi.tuna.tsinghua.edu.cn/simple/', noteZh: '稳定，推荐首选', noteEn: 'Stable, recommended' },
        { id: 'aliyun', nameZh: '阿里云 PyPI', nameEn: 'Aliyun PyPI', url: 'https://mirrors.aliyun.com/pypi/simple/', noteZh: '企业级稳定性', noteEn: 'Enterprise-grade stability' },
        { id: 'ustc', nameZh: '中科大 PyPI', nameEn: 'USTC PyPI', url: 'https://pypi.mirrors.ustc.edu.cn/simple/', noteZh: '科研场景常用', noteEn: 'Popular in research networks' },
        { id: 'tencentcloud', nameZh: '腾讯云 PyPI', nameEn: 'Tencent Cloud PyPI', url: 'https://mirrors.cloud.tencent.com/pypi/simple/', noteZh: '腾讯云环境推荐', noteEn: 'Recommended on Tencent Cloud' },
        { id: 'huaweicloud', nameZh: '华为云 PyPI', nameEn: 'Huawei Cloud PyPI', url: 'https://repo.huaweicloud.com/repository/pypi/simple/', noteZh: '华为云环境推荐', noteEn: 'Recommended on Huawei Cloud' }
      ]
    },
    go: {
      labelZh: 'Go module proxy', labelEn: 'Go module proxy',
      mirrors: [
        { id: 'qiniu', nameZh: '七牛云 goproxy.cn', nameEn: 'Qiniu goproxy.cn', url: 'https://goproxy.cn', noteZh: '国内最常用，推荐首选', noteEn: 'Most widely used, recommended' },
        { id: 'aliyun', nameZh: '阿里云 Go 代理', nameEn: 'Aliyun Go proxy', url: 'https://mirrors.aliyun.com/goproxy/', noteZh: '注意 URL 末尾斜杠', noteEn: 'Keep the trailing slash' },
        { id: 'baidu', nameZh: '百度 Go 代理', nameEn: 'Baidu Go proxy', url: 'https://goproxy.bj.bcebos.com/', noteZh: '可作备选', noteEn: 'Fallback' },
        { id: 'tencentcloud', nameZh: '腾讯云 Go 代理', nameEn: 'Tencent Cloud Go proxy', url: 'https://mirrors.cloud.tencent.com/go/', noteZh: '腾讯云环境推荐', noteEn: 'Recommended on Tencent Cloud' },
        { id: 'golang-cn', nameZh: 'Go 官方中国代理', nameEn: 'Go official CN proxy', url: 'https://proxy.golang.com.cn', noteZh: '官方维护，可作兜底', noteEn: 'Officially maintained fallback' }
      ]
    },
    gradle: {
      labelZh: 'Gradle 仓库与发行包', labelEn: 'Gradle repos and distributions',
      mirrors: [
        { id: 'aliyun-public', nameZh: '阿里云公共仓库', nameEn: 'Aliyun Public', url: 'https://maven.aliyun.com/repository/public', purpose: 'repo', noteZh: 'Gradle 依赖仓库', noteEn: 'Dependency repository' },
        { id: 'aliyun-plugin', nameZh: '阿里云 Gradle 插件仓库', nameEn: 'Aliyun Gradle Plugin', url: 'https://maven.aliyun.com/repository/gradle-plugin', purpose: 'plugin', noteZh: 'Gradle 插件仓库', noteEn: 'Plugin repository' },
        { id: 'aliyun-dist', nameZh: '阿里云 Gradle 发行包', nameEn: 'Aliyun distributions', url: 'https://mirrors.aliyun.com/gradle/distributions/', purpose: 'dist', noteZh: 'Wrapper 下载地址', noteEn: 'Gradle wrapper downloads' },
        { id: 'huaweicloud', nameZh: '华为云 Maven', nameEn: 'Huawei Cloud Maven', url: 'https://repo.huaweicloud.com/repository/maven/', purpose: 'repo', noteZh: '华为云与鲲鹏环境优选', noteEn: 'Preferred on Huawei Cloud / Kunpeng' },
        { id: 'tencentcloud', nameZh: '腾讯云 Maven', nameEn: 'Tencent Cloud Maven', url: 'https://mirrors.cloud.tencent.com/nexus/repository/maven-public/', purpose: 'repo', noteZh: '腾讯云环境推荐', noteEn: 'Recommended on Tencent Cloud' },
        { id: 'tencent-dist', nameZh: '腾讯云 Gradle 发行包', nameEn: 'Tencent Cloud distributions', url: 'https://mirrors.cloud.tencent.com/gradle/', purpose: 'dist', noteZh: 'Wrapper 下载地址', noteEn: 'Gradle wrapper downloads' }
      ]
    }
  };

  const escXml = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  const shq = value => "'" + String(value == null ? '' : value).replace(/'/g, "'\\''") + "'";
  const list = kind => (CATALOG[kind] && CATALOG[kind].mirrors) || [];
  const find = (kind, url) => list(kind).find(m => m.url === url) || null;
  const hostOf = url => {
    const m = /^https?:\/\/([^/]+)/i.exec(String(url || ''));
    return m ? m[1] : '';
  };

  function generate(kind, rawUrl, opts) {
    const o = opts || {};
    const url = String(rawUrl || '').trim();
    const warnings = [];
    if (!/^https:\/\//i.test(url)) {
      return { text: '', warnings: [{ zh: '镜像地址必须使用 https:// 开头。', en: 'Mirror URL must start with https://.' }] };
    }
    const entry = find(kind, url);
    const name = entry ? entry.nameEn : 'Custom Mirror';
    let text = '';

    if (kind === 'maven') {
      const mo = o.mirrorOf || 'central';
      const mirror = '<mirror>\n  <id>' + escXml(entry ? entry.id : 'custom-mirror') + '</id>' +
        '\n  <mirrorOf>' + escXml(mo) + '</mirrorOf>' +
        '\n  <name>' + escXml(name) + '</name>' +
        '\n  <url>' + escXml(url) + '</url>\n</mirror>';
      text = o.full
        ? '<settings xmlns="http://maven.apache.org/SETTINGS/1.0.0">\n  <mirrors>\n' +
          mirror.split('\n').map(l => '    ' + l).join('\n') + '\n  </mirrors>\n</settings>'
        : mirror;
      text += '\n\n# 写入 ~/.m2/settings.xml 的 <mirrors> 节点后执行：\nmvn -U clean dependency:resolve';
      if (mo === '*') {
        warnings.push({ zh: 'mirrorOf=* 会代理所有仓库；有私服时请改用 central 或 *,!company-repo 排除规则。', en: 'mirrorOf=* proxies every repository. Use central or an exclusion rule with private repos.' });
      }
      if (!entry) {
        warnings.push({ zh: '自定义 URL 请仅来自镜像站官方说明。', en: 'Use a custom URL only from the mirror site official documentation.' });
      }
    } else if (kind === 'npm') {
      text = '# 项目级 .npmrc（推荐随仓库提交）\nregistry=' + url +
        '\n\n# 用户级配置\nnpm config set registry ' + shq(url) +
        '\nnpm config get registry\n\n# 临时使用（不修改配置）\nnpm install <pkg> --registry=' + url +
        '\n\n# pnpm / yarn\npnpm config set registry ' + shq(url) + '\nyarn config set registry ' + shq(url);
      warnings.push({ zh: '镜像可能存在同步延迟；发布或排查异常包时临时切回 https://registry.npmjs.org/。', en: 'Mirrors may lag behind. Temporarily switch back to https://registry.npmjs.org/ when debugging.' });
    } else if (kind === 'nodejs') {
      text = '# nvm（macOS / Linux），写入 ~/.zshrc 或 ~/.bashrc\nexport NVM_NODEJS_ORG_MIRROR=' + url +
        '\nnvm ls-remote\nnvm install --lts\n\n# nvm-windows\nnvm node_mirror ' + url +
        '\n\n# 直接下载：进入该镜像目录选择版本目录与对应平台安装包' +
        '\n# 下载后请核对官方 SHA256 校验值再安装';
    } else if (kind === 'docker') {
      const extra = (o.extra || '').split(/[,，\s]+/).map(s => s.trim()).filter(s => /^https:\/\//i.test(s) && s !== url);
      const mirrors = [url].concat(extra).slice(0, 4);
      const json = '{\n  "registry-mirrors": [\n' +
        mirrors.map((u, i) => '    ' + JSON.stringify(u) + (i < mirrors.length - 1 ? ',' : '')).join('\n') +
        '\n  ]\n}';
      text = '# Linux: /etc/docker/daemon.json\n' + json +
        '\n\nsudo systemctl daemon-reload\nsudo systemctl restart docker' +
        '\ndocker info | grep -A 5 "Registry Mirrors"' +
        '\n\n# macOS / Windows: Docker Desktop → Settings → Docker Engine → 粘贴 registry-mirrors → Apply & Restart';
      warnings.push({ zh: '网易、中科大、清华等旧 Docker Hub 加速器已陆续停服；请以镜像站当前公告为准，并配置多个源容灾。', en: 'Legacy accelerators (NetEase, USTC, TUNA) have stopped syncing. Check current notices and configure multiple mirrors.' });
      if (url.indexOf('aliyuncs.com') >= 0 || url.indexOf('tencentyun.com') >= 0) {
        warnings.push({ zh: '云厂商专属加速器需在对应云主机内网使用，请替换为控制台给出的专属地址。', en: 'Cloud-provider accelerators work only inside that cloud network; replace with the URL from your console.' });
      }
    } else if (kind === 'pip') {
      const host = hostOf(url);
      text = '# 用户级永久配置\npip config set global.index-url ' + shq(url) +
        (host ? '\npip config set global.trusted-host ' + shq(host) : '') +
        '\n\n# 临时使用\npip install <pkg> -i ' + shq(url) +
        '\n\n# 恢复官方源\npip config unset global.index-url';
      warnings.push({ zh: 'trusted-host 会降低传输校验强度，仅在镜像站明确要求时设置。', en: 'trusted-host weakens transport validation. Set it only when the mirror documentation requires it.' });
    } else if (kind === 'go') {
      text = '# 推荐写法：代理 + 直连兜底\ngo env -w GOPROXY=' + shq(url + ',direct') +
        '\ngo env GOPROXY\n\n# 私有仓库绕过代理\ngo env -w GOPRIVATE=*.company.com,gitlab.internal' +
        '\n\n# 如操作系统已设置同名环境变量，go env -w 不会覆盖它，需先 unset GOPROXY';
      if (url.slice(-1) === '/') {
        warnings.push({ zh: '该代理 URL 末尾带斜杠，请勿删除，否则可能 404。', en: 'Keep the trailing slash on this proxy URL or requests may return 404.' });
      }
    } else if (kind === 'gradle') {
      if (entry && entry.purpose === 'dist') {
        text = '# gradle/wrapper/gradle-wrapper.properties\ndistributionUrl=' + url.replace(/\/$/, '') + '/gradle-8.14-bin.zip' +
          '\n\n# 请按项目实际 Gradle 版本替换文件名，并核对官方 SHA256 校验值';
      } else {
        text = '// settings.gradle（Gradle 7+ 推荐）\ndependencyResolutionManagement {\n' +
          '  repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)\n  repositories {\n' +
          "    maven { url '" + url + "' }\n" +
          "    maven { url 'https://maven.aliyun.com/repository/gradle-plugin' }\n" +
          '    google()\n    mavenCentral() // 保留官方源兜底\n  }\n}\n\n' +
          '// Gradle 8+ 插件管理可另在 settings.gradle 的 pluginManagement 中配置同一仓库';
      }
      warnings.push({ zh: 'Gradle 依赖仓库与插件仓库是两条链路，只改 repositories 可能仍无法下载插件。', en: 'Dependency repos and plugin repos are separate; changing repositories alone may not fix plugin downloads.' });
    } else {
      warnings.push({ zh: '暂不支持该生态的镜像生成。', en: 'Mirror generation for this ecosystem is not available.' });
    }
    return { text: text, warnings: warnings };
  }

  window.TywKitMirrors = {
    catalog: CATALOG,
    list: list,
    find: find,
    generate: generate,
    hostOf: hostOf
  };
})();
