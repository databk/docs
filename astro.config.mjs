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
            'zh-cn': '快速开始',
          },
          items: [
            {
              label: 'Installation',
              translations: {
                'zh-cn': '安装',
              },
              link: '/getting-started/installation/',
            },
            {
              label: 'Quick Start',
              translations: {
                'zh-cn': '快速开始',
              },
              link: '/getting-started/quick-start/',
            },
            {
              label: 'Configuration',
              translations: {
                'zh-cn': '配置',
              },
              link: '/getting-started/configuration/',
            },
          ],
        },
        {
          label: 'Guides',
          translations: {
            'zh-cn': '指南',
          },
          items: [
            {
              label: 'Authentication',
              translations: {
                'zh-cn': '认证',
              },
              link: '/guides/authentication/',
            },
            {
              label: 'Role-Based Access Control',
              translations: {
                'zh-cn': '角色权限控制',
              },
              link: '/guides/rbac/',
            },
            {
              label: 'Address Book',
              translations: {
                'zh-cn': '地址簿',
              },
              link: '/guides/address-book/',
            },
            {
              label: 'Strategy',
              translations: {
                'zh-cn': '策略配置',
              },
              link: '/guides/strategy/',
            },
            {
              label: 'Audit Logging',
              translations: {
                'zh-cn': '审计日志',
              },
              link: '/guides/audit-logging/',
            },
            {
              label: 'Server Management',
              translations: {
                'zh-cn': '服务器管理',
              },
              link: '/guides/server-management/',
            },
            {
              label: 'Database Migrations',
              translations: {
                'zh-cn': '数据库迁移',
              },
              link: '/guides/database-migrations/',
            },
            {
              label: 'System Update',
              translations: {
                'zh-cn': '系统更新',
              },
              link: '/guides/system-update/',
            },
            {
              label: 'Web Client',
              translations: {
                'zh-cn': 'Web 客户端',
              },
              link: '/guides/web-client/',
            },
            {
              label: 'Frontend Development',
              translations: {
                'zh-cn': '前端开发',
              },
              link: '/guides/frontend-development/',
            },
          ],
        },
        {
          label: 'Deployment',
          translations: {
            'zh-cn': '部署',
          },
          items: [
            {
              label: 'Docker',
              translations: {
                'zh-cn': 'Docker 部署',
              },
              link: '/deployment/docker/',
            },
            {
              label: 'Linux',
              translations: {
                'zh-cn': 'Linux 部署',
              },
              link: '/deployment/linux/',
            },
            {
              label: 'OpenWrt',
              translations: {
                'zh-cn': 'OpenWrt 部署',
              },
              link: '/deployment/openwrt/',
            },
            {
              label: 'Single Executable',
              translations: {
                'zh-cn': '单文件打包',
              },
              link: '/deployment/sea/',
            },
          ],
        },
        {
          label: 'Reference',
          translations: {
            'zh-cn': '参考',
          },
          items: [
            {
              label: 'Architecture',
              translations: {
                'zh-cn': '架构概览',
              },
              link: '/reference/architecture/',
            },
            {
              label: 'API Overview',
              translations: {
                'zh-cn': 'API 概览',
              },
              link: '/reference/api-overview/',
            },
          ],
        },
      ],
    }),
  ],
});