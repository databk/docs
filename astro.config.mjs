import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.databk.top',
  integrations: [
    starlight({
      logo: {
        src: './src/assets/logo.svg',
      },
      title: 'RustDesk Console',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        'zh-cn': {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      social: [
        {
          label: 'GitHub',
          icon: 'github',
          href: 'https://github.com/databk/rustdesk-console',
        },
        {
          label: 'Discord',
          icon: 'discord',
          href: 'https://discord.gg/vrQSJfqpwD',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/databk/docs/edit/main/',
      },
      sidebar: [
        {
          label: 'Getting Started',
          translations: {
            'zh-CN': '快速开始',
          },
          items: [
            {
              label: 'What is RustDesk Console?',
              translations: {
                'zh-CN': '什么是 RustDesk Console？',
              },
              link: '/getting-started/introduction/',
            },
            {
              label: 'Choose Deployment Method',
              translations: {
                'zh-CN': '选择部署方式',
              },
              link: '/getting-started/choose-deployment/',
            },
            {
              label: 'Docker Deployment',
              translations: {
                'zh-CN': 'Docker 部署',
              },
              link: '/getting-started/docker/',
            },
            {
              label: 'Linux Deployment',
              translations: {
                'zh-CN': 'Linux 部署',
              },
              link: '/getting-started/linux/',
            },
            {
              label: 'OpenWrt Deployment',
              translations: {
                'zh-CN': 'OpenWrt 部署',
              },
              link: '/getting-started/openwrt/',
            },
            {
              label: 'Single Executable (SEA)',
              translations: {
                'zh-CN': '单文件打包（SEA）',
              },
              link: '/getting-started/sea/',
            },
            {
              label: 'Reverse Proxy & HTTPS',
              translations: {
                'zh-CN': '反向代理与 HTTPS',
              },
              link: '/getting-started/reverse-proxy/',
            },
            {
              label: 'First Login & Setup',
              translations: {
                'zh-CN': '首次登录与配置',
              },
              link: '/getting-started/first-setup/',
            },
          ],
        },
        {
          label: 'User Guide',
          translations: {
            'zh-CN': '使用指南',
          },
          items: [
            {
              label: 'Dashboard',
              translations: {
                'zh-CN': '仪表盘',
              },
              link: '/user-guide/dashboard/',
            },
            {
              label: 'Address Book',
              translations: {
                'zh-CN': '地址簿',
              },
              link: '/user-guide/address-book/',
            },
            {
              label: 'Device Management',
              translations: {
                'zh-CN': '设备管理',
              },
              link: '/user-guide/devices/',
            },
            {
              label: 'Web Client',
              translations: {
                'zh-CN': 'Web Client',
              },
              link: '/user-guide/web-client/',
            },
            {
              label: 'Strategy Configuration',
              translations: {
                'zh-CN': '策略配置',
              },
              link: '/user-guide/strategy/',
            },
            {
              label: 'Personal Center',
              translations: {
                'zh-CN': '个人中心',
              },
              link: '/user-guide/personal-center/',
            },
          ],
        },
        {
          label: 'Admin Guide',
          translations: {
            'zh-CN': '管理指南',
          },
          items: [
            {
              label: 'User Management',
              translations: {
                'zh-CN': '用户管理',
              },
              link: '/admin-guide/users/',
            },
            {
              label: 'Roles & Permissions',
              translations: {
                'zh-CN': '角色与权限',
              },
              link: '/admin-guide/rbac/',
            },
            {
              label: 'Groups',
              translations: {
                'zh-CN': '用户组与设备组',
              },
              link: '/admin-guide/groups/',
            },
            {
              label: 'Authentication',
              translations: {
                'zh-CN': '认证配置',
              },
              link: '/admin-guide/authentication/',
            },
            {
              label: 'Audit Logs',
              translations: {
                'zh-CN': '审计日志',
              },
              link: '/admin-guide/audit-logs/',
            },
            {
              label: 'Server Management',
              translations: {
                'zh-CN': '服务器管理',
              },
              link: '/admin-guide/server-management/',
            },
            {
              label: 'Custom Client Builder',
              translations: {
                'zh-CN': '自定义客户端构建',
              },
              link: '/admin-guide/custom-client/',
            },
            {
              label: 'System Settings',
              translations: {
                'zh-CN': '系统设置',
              },
              link: '/admin-guide/system-settings/',
            },
            {
              label: 'System Update',
              translations: {
                'zh-CN': '系统更新',
              },
              link: '/admin-guide/system-update/',
            },
            {
              label: 'Device Clone Isolation',
              translations: {
                'zh-CN': '设备克隆隔离',
              },
              link: '/admin-guide/device-clone-isolation/',
            },
          ],
        },
        {
          label: 'Troubleshooting',
          translations: {
            'zh-CN': '故障排除',
          },
          items: [
            {
              label: 'FAQ',
              translations: {
                'zh-CN': '常见问题',
              },
              link: '/troubleshooting/faq/',
            },
            {
              label: 'Web Client Issues',
              translations: {
                'zh-CN': 'Web Client 问题',
              },
              link: '/troubleshooting/web-client/',
            },
            {
              label: 'Device Offline',
              translations: {
                'zh-CN': '设备显示离线',
              },
              link: '/troubleshooting/device-offline/',
            },
            {
              label: 'HTTPS / Reverse Proxy',
              translations: {
                'zh-CN': 'HTTPS / 反向代理问题',
              },
              link: '/troubleshooting/reverse-proxy/',
            },
            {
              label: 'Custom Client Build Failures',
              translations: {
                'zh-CN': '自定义客户端构建失败',
              },
              link: '/troubleshooting/custom-client/',
            },
            {
              label: 'Database Issues',
              translations: {
                'zh-CN': '数据库问题',
              },
              link: '/troubleshooting/database/',
            },
            {
              label: 'Updater Errors',
              translations: {
                'zh-CN': '更新器报错',
              },
              link: '/troubleshooting/updater/',
            },
            {
              label: 'Recovery Tools',
              translations: {
                'zh-CN': '恢复工具',
              },
              link: '/troubleshooting/recovery/',
            },
          ],
        },
        {
          label: 'Reference',
          translations: {
            'zh-CN': '技术参考',
          },
          items: [
            {
              label: 'Architecture',
              translations: {
                'zh-CN': '架构概览',
              },
              link: '/reference/architecture/',
            },
            {
              label: 'API Reference',
              translations: {
                'zh-CN': 'API 参考',
              },
              link: '/reference/api/',
            },
            {
              label: 'Environment Variables',
              translations: {
                'zh-CN': '环境变量',
              },
              link: '/reference/env-vars/',
            },
            {
              label: 'Database Migrations',
              translations: {
                'zh-CN': '数据库迁移',
              },
              link: '/reference/database-migrations/',
            },
            {
              label: 'Frontend Development',
              translations: {
                'zh-CN': '前端开发',
              },
              link: '/reference/frontend-development/',
            },
            {
              label: 'Deployment Topology',
              translations: {
                'zh-CN': '部署架构',
              },
              link: '/reference/deployment-topology/',
            },
          ],
        },
      ],
    }),
  ],
});
