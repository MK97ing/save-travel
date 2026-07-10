<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    :stroke="color"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="st-icon"
    v-bind="$attrs"
  >
    <!-- 搜索 -->
    <template v-if="name === 'search'">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </template>
    <!-- 设置/齿轮 -->
    <template v-else-if="name === 'settings'">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </template>
    <!-- 钱包/预算 -->
    <template v-else-if="name === 'wallet'">
      <rect x="2" y="5" width="20" height="14" rx="2"/>
      <path d="M16 12h.01"/><path d="M2 10h20"/>
    </template>
    <!-- 火车/高铁 -->
    <template v-else-if="name === 'train'">
      <rect x="4" y="3" width="16" height="16" rx="2"/>
      <path d="M4 11h16"/><path d="M12 3v8"/><path d="M8 19l-2 3"/><path d="M16 19l2 3"/>
      <circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>
    </template>
    <!-- 酒店/住宿 -->
    <template v-else-if="name === 'hotel'">
      <path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/>
      <path d="M9 21v-6h6v6"/><path d="M9 9h.01"/><path d="M15 9h.01"/>
    </template>
    <!-- 美食/碗 -->
    <template v-else-if="name === 'food'">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
      <line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/>
      <line x1="14" y1="1" x2="14" y2="4"/>
    </template>
    <!-- 门票 -->
    <template v-else-if="name === 'ticket'">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
      <path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>
    </template>
    <!-- 地图/定位 -->
    <template v-else-if="name === 'map'">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
      <line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
    </template>
    <!-- 定位 pin -->
    <template v-else-if="name === 'pin'">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </template>
    <!-- 灯泡/提示 -->
    <template v-else-if="name === 'lightbulb'">
      <path d="M9 18h6"/><path d="M10 22h4"/>
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>
    </template>
    <!-- 天气-晴 -->
    <template v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </template>
    <!-- 天气-多云 -->
    <template v-else-if="name === 'cloud-sun'">
      <path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/>
      <path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/>
      <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>
    </template>
    <!-- 天气-阴 -->
    <template v-else-if="name === 'cloud'">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
    </template>
    <!-- 天气-雨 -->
    <template v-else-if="name === 'cloud-rain'">
      <path d="M16 13v8"/><path d="M8 13v8"/><path d="M12 15v8"/>
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/>
    </template>
    <!-- 天气-雪 -->
    <template v-else-if="name === 'cloud-snow'">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/>
      <path d="M8 15h.01"/><path d="M8 19h.01"/><path d="M12 17h.01"/>
      <path d="M12 21h.01"/><path d="M16 15h.01"/><path d="M16 19h.01"/>
    </template>
    <!-- 天气-雾 -->
    <template v-else-if="name === 'cloud-fog'">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/>
      <path d="M8 19v2"/><path d="M12 19v2"/><path d="M16 19v2"/>
    </template>
    <!-- 手机 -->
    <template v-else-if="name === 'smartphone'">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </template>
    <!-- 地铁 -->
    <template v-else-if="name === 'metro'">
      <rect x="6" y="3" width="12" height="14" rx="3"/>
      <path d="M6 8h12"/><path d="M6 12h12"/>
      <circle cx="9" cy="15" r="1"/><circle cx="15" cy="15" r="1"/>
      <path d="M8 17l-1 4"/><path d="M16 17l1 4"/>
    </template>
    <!-- 出租车 -->
    <template v-else-if="name === 'taxi'">
      <path d="M5 17h2m10 0h2"/><path d="M2 9l2-5h16l2 5"/>
      <path d="M4 9v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"/>
      <path d="M10 2v3"/><path d="M14 2v3"/><path d="M12 12v3"/>
    </template>
    <!-- 步行 -->
    <template v-else-if="name === 'walk'">
      <circle cx="12" cy="5" r="2"/><path d="M7 21l3-7 2.5 2.5L17 8"/>
      <path d="M7 21l-2 1"/><path d="M10 14l-3 2"/>
    </template>
    <!-- 日历 -->
    <template v-else-if="name === 'calendar'">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </template>
    <!-- 保存/下载 -->
    <template v-else-if="name === 'save'">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </template>
    <!-- 已保存/勾选 -->
    <template v-else-if="name === 'check'">
      <polyline points="20 6 9 17 4 12"/>
    </template>
    <!-- 警告三角 -->
    <template v-else-if="name === 'alert-triangle'">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </template>
    <!-- 对勾圆 -->
    <template v-else-if="name === 'check-circle'">
      <circle cx="12" cy="12" r="10"/><polyline points="16 10 10 16 8 14"/>
    </template>
    <!-- 叉号圆 -->
    <template v-else-if="name === 'x-circle'">
      <circle cx="12" cy="12" r="10"/>
      <line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
    </template>
    <!-- 箭头左 -->
    <template v-else-if="name === 'arrow-left'">
      <line x1="19" y1="12" x2="5" y2="12"/>
      <polyline points="12 19 5 12 12 5"/>
    </template>
    <!-- 箭头右 -->
    <template v-else-if="name === 'arrow-right'">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </template>
    <!-- 上下箭头 -->
    <template v-else-if="name === 'chevron-up'">
      <polyline points="18 15 12 9 6 15"/>
    </template>
    <template v-else-if="name === 'chevron-down'">
      <polyline points="6 9 12 15 18 9"/>
    </template>
    <!-- 链接 -->
    <template v-else-if="name === 'link'">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </template>
    <!-- 外部链接 -->
    <template v-else-if="name === 'external-link'">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
    </template>
    <!-- 星星 -->
    <template v-else-if="name === 'star'">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </template>
    <!-- 书包/背包 -->
    <template v-else-if="name === 'backpack'">
      <path d="M4 10a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10z"/>
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
      <path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/>
    </template>
    <!-- 盾牌 -->
    <template v-else-if="name === 'shield'">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </template>
    <!-- 相机 -->
    <template v-else-if="name === 'camera'">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
      <circle cx="12" cy="13" r="4"/>
    </template>
    <!-- 时钟 -->
    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </template>
    <!-- 建筑/地标 -->
    <template v-else-if="name === 'landmark'">
      <line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/>
      <line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/>
      <line x1="18" y1="18" x2="18" y2="11"/>
      <polygon points="12 2 20 7 4 7"/>
    </template>
    <!-- 图表/统计 -->
    <template v-else-if="name === 'bar-chart'">
      <line x1="12" y1="20" x2="12" y2="10"/>
      <line x1="18" y1="20" x2="18" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="16"/>
    </template>
    <!-- 文档 -->
    <template v-else-if="name === 'document'">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </template>
    <!-- 硬币/省钱 -->
    <template v-else-if="name === 'coins'">
      <circle cx="9" cy="9" r="7"/><circle cx="15" cy="15" r="7"/>
      <path d="M15 11h-1a2 2 0 0 0-1 3.5h3a2 2 0 0 1-1 3.5h-2"/>
      <path d="M9 7h0"/><path d="M9 11h0"/><path d="M9 15h0"/>
    </template>
    <!-- 自行车 -->
    <template v-else-if="name === 'bike'">
      <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
      <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"/>
    </template>
    <!-- 比萨/烤串 -->
    <template v-else-if="name === 'pizza'">
      <path d="M15 11h.01"/><path d="M11 15h.01"/>
      <path d="M16 16h.01"/><path d="m2 16 20 6-6-20z"/>
      <path d="M14.5 9.5 17 12"/>
    </template>
    <!-- 咖啡杯 -->
    <template v-else-if="name === 'coffee'">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
      <line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/>
      <line x1="14" y1="1" x2="14" y2="4"/>
    </template>
    <!-- 夜车/月亮 -->
    <template v-else-if="name === 'moon'">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </template>
    <!-- 火/热门 -->
    <template v-else-if="name === 'flame'">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
    </template>
    <!-- 宝石/宝藏 -->
    <template v-else-if="name === 'gem'">
      <path d="M6 3h12l4 6-10 13L2 9z"/>
      <path d="M11 3l1 6"/><path d="M2 9h20"/>
      <path d="M10 2l-1 7"/><path d="M14 2l1 7"/>
    </template>
    <!-- 秘密/小声 -->
    <template v-else-if="name === 'eye-off'">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </template>
    <!-- 空状态地图 -->
    <template v-else-if="name === 'map-empty'">
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 12h8"/><path d="M12 8v8"/>
    </template>
    <!-- 列表 -->
    <template v-else-if="name === 'list'">
      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
      <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
      <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
    </template>
    <!-- 图书馆 -->
    <template v-else-if="name === 'library'">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </template>
    <!-- 城堡 -->
    <template v-else-if="name === 'building'">
      <rect x="4" y="2" width="16" height="20" rx="2"/>
      <path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/>
      <path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/>
      <path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>
    </template>
    <!-- 自定义文字 fallback（保留emoji兼容） -->
    <template v-else>
      <text x="12" y="16" text-anchor="middle" :font-size="size * 0.6" fill="none">{{ name }}</text>
    </template>
  </svg>
</template>

<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 20 },
  color: { type: String, default: 'currentColor' }
})
</script>

<style scoped>
.st-icon {
  display: inline-block;
  vertical-align: middle;
  flex-shrink: 0;
}
</style>
