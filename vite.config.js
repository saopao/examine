import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import postcsspxtoviewport from 'postcss-px-to-viewport'
import fixReactVirtualized from 'esbuild-plugin-react-virtualized'

export default defineConfig({
    plugins: [react()],
    optimizeDeps: {
        esbuildOptions: {
            plugins: [fixReactVirtualized]
        }
    },
    css: {
        postcss: {
            plugins: [
                postcsspxtoviewport({
                    viewportWidth: 750, // 设计稿的视口宽度
                    viewportUnit: 'vw', // 转换后的视口单位
                    unitPrecision: 5, // 单位转换后保留的小数位数
                    propList: ['*'], // 可以从 px 转换为 vw 的 CSS 属性列表
                    selectorBlackList: [], // 黑名单中的选择器将忽略转换
                    minPixelValue: 1, // 小于或等于`1px`不转换为视口单位
                    mediaQuery: false, // 允许在媒体查询中转换`px`
                    exclude: [] // 忽略某些文件夹下的文件或特定文件
                })
            ]
        }
    },
    server: { host: '0.0.0.0' }
})
