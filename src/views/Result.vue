<template>
  <div class="guide-page" v-if="plan">
    <!-- Hero 头部 -->
    <section class="guide-hero">
      <div class="container">
        <div class="hero-route">
          <span class="hero-btn" @click="$router.back()">← 返回修改</span>
          <span class="hero-route-sep">|</span>
          <span><Icon name="pin" :size="16" /> {{ plan.params.departure }}</span>
          <template v-if="!plan.isLocalTrip">
            <span class="hero-arrow"><Icon name="arrow-right" :size="16" /></span>
            <span><Icon name="train" :size="16" /></span>
            <span class="hero-arrow"><Icon name="arrow-right" :size="16" /></span>
          </template>
          <span><Icon name="map" :size="16" /> {{ plan.city.name }}</span>
        </div>
        <h1 class="hero-title">
          <template v-if="plan.isLocalTrip">{{ plan.city.name }} 同城出游攻略</template>
          <template v-else>{{ plan.params.departure }} <span class="inline-icon"><Icon name="arrow-right" :size="16" /></span> {{ plan.city.name }}</template>
          <span class="hero-subtitle-inline">学生穷游全攻略</span>
        </h1>
        <p class="hero-desc">{{ plan.city.description }}。所有车票、酒店、美食、路线点击按钮可跳转到官方平台查询实时信息。</p>
        <!-- 实时天气 -->
        <div class="hero-weather" v-if="plan.liveWeather">
          <span class="hw-icon"><Icon :name="getWeatherIcon(plan.liveWeather.weather)" :size="24" /></span>
          <span class="hw-text">{{ plan.liveWeather.weather }} {{ plan.liveWeather.temperature }}°C</span>
          <span class="hw-extra">湿度{{ plan.liveWeather.humidity }}% · {{ plan.liveWeather.windDirection }}{{ plan.liveWeather.windPower }}级</span>
          <span class="hw-source">高德天气实时数据</span>
        </div>
        <div class="hero-stats">
          <div class="stat-card">
            <span class="stat-num">{{ plan.params.days }}天{{ plan.nights }}晚</span>
            <span class="stat-label">行程</span>
          </div>
          <div class="stat-card stat-main">
            <span class="stat-num">≈¥{{ formatMoney(plan.totalEstimated) }}</span>
            <span class="stat-label">预估人均</span>
          </div>
          <template v-if="!plan.isLocalTrip">
            <a class="stat-card stat-link" :href="getTrainLink()" target="_blank" rel="noopener">
              <span class="stat-num">查12306</span>
              <span class="stat-label">普通票·实时查</span>
            </a>
            <a class="stat-card stat-link" :href="getTrainLink()" target="_blank" rel="noopener">
              <span class="stat-num"><Icon name="train" :size="20" /></span>
              <span class="stat-label">实时票价余票</span>
            </a>
          </template>
          <template v-else>
            <div class="stat-card">
              <span class="stat-num">¥{{ plan.localTransportCost }}</span>
              <span class="stat-label">市内交通</span>
            </div>
            <div class="stat-card">
              <span class="stat-num">同城</span>
              <span class="stat-label">无需火车票</span>
            </div>
          </template>
        </div>
      </div>
    </section>

    <div class="container guide-content">

      <!-- 顶部快捷查询大入口 -->
      <section class="quick-entry-section">
        <h2 class="g-title"><span class="g-icon"><Icon name="search" :size="20" /></span>一键查询（出发前必做）</h2>
        <p class="g-desc">以下按钮直接跳转到官方平台，查看实时余票、房价、路线，预订后才真正锁定价格：</p>
        <div class="quick-grid">
          <a v-if="!plan.isLocalTrip" :href="getTrainLink()" target="_blank" class="qe-card qe-train">
            <div class="qe-icon"><Icon name="train" :size="20" /></div>
            <div class="qe-body">
              <strong>12306 买火车票</strong>
              <em>实时车次·余票·准确票价</em>
            </div>
            <span class="qe-arrow"><Icon name="arrow-right" :size="16" /></span>
          </a>
          <a :href="elink('hotelCtrip')" target="_blank" rel="noopener" class="qe-card qe-hotel">
            <div class="qe-icon"><Icon name="hotel" :size="20" /></div>
            <div class="qe-body">
              <strong>携程订酒店</strong>
              <em>实时房价·评价·预订</em>
            </div>
            <span class="qe-arrow"><Icon name="arrow-right" :size="16" /></span>
          </a>
          <a :href="elink('hotelAmap')" target="_blank" rel="noopener" class="qe-card qe-amap">
            <div class="qe-icon"><Icon name="map" :size="20" /></div>
            <div class="qe-body">
              <strong>高德搜酒店</strong>
              <em>看位置搜附近</em>
            </div>
            <span class="qe-arrow"><Icon name="arrow-right" :size="16" /></span>
          </a>
          <a :href="elink('attractionMap')" target="_blank" rel="noopener" class="qe-card qe-map">
            <div class="qe-icon"><Icon name="map" :size="20" /></div>
            <div class="qe-body">
              <strong>高德查景点路线</strong>
              <em>导航·公交·打车预估</em>
            </div>
            <span class="qe-arrow"><Icon name="arrow-right" :size="16" /></span>
          </a>
          <a :href="elink('weather')" target="_blank" rel="noopener" class="qe-card qe-weather">
            <div class="qe-icon"><Icon name="cloud-sun" :size="20" /></div>
            <div class="qe-body">
              <strong>查天气预报</strong>
              <em>准备衣物和雨具</em>
            </div>
            <span class="qe-arrow"><Icon name="arrow-right" :size="16" /></span>
          </a>
        </div>
      </section>

      <!-- 天气预报（高德API实时数据） -->
      <section class="g-section" v-if="plan.weatherForecasts && plan.weatherForecasts.length > 0">
        <h2 class="g-title"><span class="g-icon"><Icon name="cloud-sun" :size="20" /></span>{{ plan.city.name }}天气预报</h2>
        <p class="g-desc">高德API实时获取，出行前几天重点关注，备好雨具或防晒用品。</p>
        <div class="weather-grid">
          <div class="wf-card" v-for="fc in plan.weatherForecasts.slice(0, 4)" :key="fc.date">
            <div class="wf-date">{{ fc.date }} {{ fc.week }}</div>
            <div class="wf-icon"><Icon :name="getWeatherIcon(fc.dayWeather)" :size="28" /></div>
            <div class="wf-range">
              <span class="wf-day">{{ fc.dayWeather }}</span>
              <span class="wf-night">{{ fc.nightWeather }}</span>
            </div>
            <div class="wf-temp">
              <span class="wt-high">{{ fc.dayTemp }}°</span>
              <span class="wt-low">{{ fc.nightTemp }}°</span>
            </div>
            <div class="wf-wind">{{ fc.dayWind }} {{ fc.dayWind === fc.nightWind ? '' : '转' + fc.nightWind }}</div>
          </div>
        </div>
      </section>

      <!-- 往返交通（同城出行时隐藏） -->
      <section class="g-section" v-if="!plan.isLocalTrip">
        <h2 class="g-title"><span class="g-icon"><Icon name="train" :size="20" /></span>往返交通</h2>
        <p class="g-desc">点击下方按钮可实时查询12306车次、时间、票价。</p>

        <div class="train-query-bar">
          <button class="train-query-btn" @click="loadTrains" :disabled="trainLoading">
            <template v-if="trainLoading">查询中...</template>
            <template v-else><Icon name="search" :size="16" /> 实时查询车次·票价·时间</template>
          </button>
          <span v-if="trainQueryMsg" class="train-query-msg">{{ trainQueryMsg }}</span>
        </div>

        <!-- 实时查询结果 -->
        <div v-if="trainResult && trainResult.trains.length > 0" class="train-result">
          <div class="train-result-header">
            <span>共 {{ trainResult.trains.length }} 趟列车</span>
            <span class="train-source-tag" v-if="trainResult.source">数据来源：{{ trainResult.source === '携程' ? '携程·含票价' : '12306·时刻表' }}</span>
            <span class="train-result-date">查询日期：{{ trainResult.queryDate }}</span>
          </div>
          <div class="train-table-wrap">
            <table class="train-table">
              <thead>
                <tr>
                  <th>车次</th>
                  <th>类型</th>
                  <th>出发</th>
                  <th>到达</th>
                  <th>历时</th>
                  <th>票价</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="t in trainResult.trains.slice(0, 15)" :key="t.trainNo" :class="{ 'train-rec': t.trainType === '高铁' }">
                  <td class="td-no">{{ t.trainNo }}</td>
                  <td><span class="train-type-badge" :class="'tt-' + t.trainType">{{ t.trainType }}</span></td>
                  <td class="td-time">{{ t.departTime }}</td>
                  <td class="td-time">{{ t.arriveTime }}</td>
                  <td class="td-dur">{{ t.duration }}</td>
                  <td class="td-price">
                    <span v-if="Object.keys(t.prices).length > 0">
                      <span v-for="(v, k) in t.prices" :key="k" class="price-tag" :class="{ 'price-highlight': k === '二等座' }">{{ k }}¥{{ v }}</span>
                    </span>
                    <span v-else class="price-na">票价见12306</span>
                  </td>
                  <td>
                    <a :href="getTrainLink()" target="_blank" class="td-link">购票</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="trainResult && trainResult.trains.length === 0 && !trainLoading" class="train-fallback">
          <p>{{ trainResult.message || '未查到车次，请直接去12306查询' }}</p>
          <a :href="getTrainLink()" target="_blank" class="btn-real">去12306查询 <Icon name="arrow-right" :size="14" /></a>
        </div>

        <!-- 无查询结果时显示参考方案 -->
        <div v-if="!trainResult && !trainLoading" class="transport-options">
          <div class="t-opt t-opt-rec">
            <div class="to-header">
              <span class="to-badge rec">推荐</span>
              <span class="to-type"><Icon name="train" :size="16" /> 高铁/动车</span>
              <span class="to-price">二等座</span>
            </div>
            <div class="to-detail">
              <span><Icon name="pin" :size="16" /> 白班车，到达后直接游玩</span>
              <span><Icon name="wallet" :size="16" /> 点击上方按钮实时查询票价和车次</span>
            </div>
            <a :href="getTrainLink()" target="_blank" class="btn-real">去12306查票 <Icon name="arrow-right" :size="14" /></a>
          </div>

          <div class="t-opt">
            <div class="to-header">
              <span class="to-badge save">省住宿</span>
              <span class="to-type"><Icon name="hotel" :size="16" /> 夕发朝至卧铺</span>
              <span class="to-price">硬卧/软卧</span>
            </div>
            <div class="to-detail">
              <span><Icon name="clock" :size="16" /> 历时较长，睡一晚到达</span>
              <span><Icon name="wallet" :size="16" /> 可省1晚住宿费</span>
            </div>
            <a :href="elink('trainAll')" target="_blank" rel="noopener" class="btn-real btn-outline-real">去12306查卧铺票 <Icon name="arrow-right" :size="14" /></a>
          </div>

          <div class="t-opt">
            <div class="to-header">
              <span class="to-badge cheap">最省钱</span>
              <span class="to-type"><Icon name="train" :size="16" /> 普速列车</span>
              <span class="to-price">硬座</span>
            </div>
            <div class="to-detail">
              <span><Icon name="clock" :size="16" /> 历时较长，但不赶时间可选</span>
              <span><Icon name="wallet" :size="16" /> 硬座最便宜</span>
            </div>
            <a :href="elink('trainAll')" target="_blank" rel="noopener" class="btn-real btn-outline-real">去12306查普速车 <Icon name="arrow-right" :size="14" /></a>
          </div>
        </div>
        <div class="g-note">
          <strong><Icon name="lightbulb" :size="16" /> 买票技巧：</strong>提前15天放票建议尽早买；可在12306 APP设置候补，成功率很高。去程和返程都要提前买好。<strong>所有票价和车次请以12306实时查询为准。</strong>
        </div>
      </section>

      <!-- 住宿 -->
      <section class="g-section">
        <h2 class="g-title"><span class="g-icon"><Icon name="hotel" :size="20" /></span>{{ plan.city.name }}住宿推荐（{{ plan.nights }}晚）</h2>
        <p class="g-desc">
          <template v-if="plan.params.locationPref === 'metro'">已优先推荐靠近地铁站/轻轨站的住宿，出行最方便。</template>
          <template v-else-if="plan.params.locationPref === 'downtown'">已优先推荐市中心商圈附近住宿，吃饭逛街方便。</template>
          <template v-else-if="plan.params.locationPref === 'station'">已优先推荐靠近火车站的住宿，到达/返程最省时。</template>
          <template v-else-if="plan.params.locationPref === 'scenic'">已优先推荐靠近景点区的住宿，游玩更轻松。</template>
          <template v-else>已优先推荐性价比最高的住宿区域。</template>
          共{{ plan.nights }}晚住宿。点击酒店名直接跳转携程查看实时价格和评价。
        </p>

        <!-- 住宿类型快速切换 -->
        <div class="hotel-type-switch">
          <span class="hts-label">住宿类型：</span>
          <a :href="elink('hotelCtripEconomy')" target="_blank" rel="noopener" class="hts-btn" :class="{ 'hts-active': plan.params.accomType === 'economy' }"><Icon name="building" :size="16" /> 经济酒店</a>
          <a :href="getComfortHotelUrl()" target="_blank" class="hts-btn" :class="{ 'hts-active': plan.params.accomType === 'hotel' }"><Icon name="building" :size="16" /> 舒适酒店</a>
          <a :href="elink('hotelCtripHomestay')" target="_blank" rel="noopener" class="hts-btn" :class="{ 'hts-active': plan.params.accomType === 'homestay' }"><Icon name="building" :size="16" /> 民宿</a>
            <a :href="elink('hotelCtrip')" target="_blank" rel="noopener" class="hts-btn" :class="{ 'hts-active': plan.params.accomType === 'hostel' }"><Icon name="hotel" :size="16" /> 青旅床位</a>
        </div>

        <!-- 5个推荐酒店 -->
        <div class="hotel-recommend-list" v-if="displayHotels.length">
          <div class="hr-item" v-for="(h, i) in displayHotels" :key="i">
            <div class="hr-rank">{{ i + 1 }}</div>
            <div class="hr-info">
              <div class="hr-name">
                <a :href="h.amapUrl" target="_blank" class="hr-name-link">{{ h.name }}</a>
                <span class="hr-tag" v-if="i === 0">首选</span>
              </div>
              <div class="hr-loc"><Icon name="pin" :size="16" /> {{ h.location }}</div>
              <div class="hr-detail" v-if="getHotelDetail(h.searchName)">
                <template v-if="getHotelDetail(h.searchName).address">
                  <div class="hr-addr"><Icon name="building" :size="16" /> {{ getHotelDetail(h.searchName).address }}</div>
                </template>
                <template v-if="getHotelDetail(h.searchName).tel && typeof getHotelDetail(h.searchName).tel === 'string' && getHotelDetail(h.searchName).tel.length > 0">
                  <div class="hr-tel"><Icon name="smartphone" :size="16" /> {{ getHotelDetail(h.searchName).tel }}</div>
                </template>
                <template v-if="getHotelDetail(h.searchName).rating && typeof getHotelDetail(h.searchName).rating === 'string' && getHotelDetail(h.searchName).rating.length > 0">
                  <div class="hr-rating"><Icon name="star" :size="16" /> 评分 {{ getHotelDetail(h.searchName).rating }}</div>
                </template>
              </div>
              <div class="hr-reason" v-if="h.reason"><Icon name="star" :size="16" /> {{ h.reason }}</div>
            </div>
            <div class="hr-right">
              <div class="hr-price">
                <span class="hr-price-num">¥{{ h.priceRange }}</span>
                <span class="hr-price-unit">/晚</span>
              </div>
              <div class="hr-btns">
                <a :href="h.amapUrl" target="_blank" class="hr-btn"><Icon name="map" :size="16" /> 高德定位</a>
                <a :href="getHotelSearchUrl(h.searchName)" target="_blank" class="hr-btn hr-btn-ctrip"><Icon name="hotel" :size="16" /> 携程查价</a>
              </div>
            </div>
          </div>
        </div>

        <!-- 查看更多 + 比价 -->
        <div class="hotel-more-btns">
          <a :href="getHotelListUrl()" target="_blank" class="btn-real">查看{{ plan.city.name }}更多{{ accomTypeLabel }} <Icon name="arrow-right" :size="14" /></a>
          <a :href="elink('hotelAmap')" target="_blank" rel="noopener" class="btn-real btn-outline-real"><Icon name="map" :size="16" /> 高德搜酒店 <Icon name="arrow-right" :size="14" /></a>
        </div>
      </section>

      <!-- 美食（分级） -->
      <section class="g-section">
        <h2 class="g-title"><span class="g-icon"><Icon name="food" :size="20" /></span>{{ plan.city.name }}美食攻略</h2>
        <p class="g-desc">所有推荐仅参考，具体店铺位置请点"高德搜店"导航前往。不要在景区门口吃饭！</p>

        <!-- 必吃 -->
        <div class="food-section" v-if="plan.mustEatFoods && plan.mustEatFoods.length">
          <h3 class="food-section-title"><Icon name="flame" :size="18" class="fs-icon" /> 必吃（来了一定要尝）</h3>
          <div class="food-list">
            <div class="food-row" v-for="(f,i) in plan.mustEatFoods" :key="'m'+i">
              <div class="food-emoji"><Icon :name="getFoodEmoji(f.name, i)" :size="24" /></div>
              <div class="food-info">
                <div class="food-nr">
                  <span class="food-n">{{ f.name }}</span>
                  <span class="food-p">¥{{ f.price }}<small>起</small></span>
                </div>
                <div class="food-w"><Icon name="pin" :size="14" /> {{ f.where }}</div>
              </div>
              <a :href="searchFoodUrl(f.name)" target="_blank" class="mini-btn">高德搜店</a>
            </div>
          </div>
        </div>

        <!-- 本地人宝藏 -->
        <div class="food-section" v-if="plan.localFoods && plan.localFoods.length">
          <h3 class="food-section-title local-title"><Icon name="gem" :size="18" class="fs-icon" /> 本地人常吃（宝藏小店）</h3>
          <div class="food-list">
            <div class="food-row food-row-local" v-for="(f,i) in plan.localFoods" :key="'l'+i">
              <div class="food-emoji"><Icon :name="getFoodEmoji(f.name, i+10)" :size="24" /></div>
              <div class="food-info">
                <div class="food-nr">
                  <span class="food-n">{{ f.name }}</span>
                  <span class="food-p">¥{{ f.price }}<small>起</small></span>
                </div>
                <div class="food-w"><Icon name="pin" :size="14" /> {{ f.where }}</div>
              </div>
              <a :href="searchFoodUrl(f.name)" target="_blank" class="mini-btn mini-local">高德搜店</a>
            </div>
          </div>
        </div>

        <!-- 隐藏小店 -->
        <div class="food-section" v-if="plan.hiddenFoods && plan.hiddenFoods.length">
          <h3 class="food-section-title hidden-title"><Icon name="eye-off" :size="18" class="fs-icon" /> 学生党私藏（便宜好吃不贵）</h3>
          <div class="food-list">
            <div class="food-row food-row-hidden" v-for="(f,i) in plan.hiddenFoods" :key="'h'+i">
              <div class="food-emoji"><Icon :name="getFoodEmoji(f.name, i+20)" :size="24" /></div>
              <div class="food-info">
                <div class="food-nr">
                  <span class="food-n">{{ f.name }}</span>
                  <span class="food-p">¥{{ f.price }}<small>起</small></span>
                </div>
                <div class="food-w"><Icon name="pin" :size="14" /> {{ f.where }}</div>
              </div>
              <a :href="searchFoodUrl(f.name)" target="_blank" class="mini-btn mini-hidden">高德搜店</a>
            </div>
          </div>
        </div>

        <div class="food-streets" v-if="plan.city.foodStreets && plan.city.foodStreets.length">
          <span class="fs-label"><Icon name="pizza" :size="16" /> 夜市/美食街：</span>
          <span class="fs-list">
            <a v-for="(s,i) in plan.city.foodStreets.slice(0,6)" :key="i" :href="searchFoodUrl(s)" target="_blank" class="fs-tag">{{ s }}</a>
          </span>
        </div>

        <div class="food-big-btns">
          <a :href="elink('attractionMap')" target="_blank" rel="noopener" class="btn-real"><Icon name="map" :size="16" /> 高德搜附近美食</a>
        </div>
      </section>

      <!-- 交通速查手册 -->
      <section class="g-section transit-handbook" v-if="plan.city.metroInfo || plan.city.distanceTable">
        <h2 class="g-title"><span class="g-icon"><Icon name="pin" :size="20" /></span>{{ plan.city.name }}交通速查手册</h2>

        <!-- 地铁关键站点 -->
        <div class="th-metro" v-if="plan.city.metroInfo">
          <h3 class="th-subtitle"><Icon name="metro" :size="18" class="fs-icon" /> 地铁关键站点</h3>
          <div class="metro-lines">
            <div class="ml-card" v-for="(line, li) in plan.city.metroInfo.lines" :key="li">
              <div class="ml-header">
                <span class="ml-badge" :class="'ml-badge-' + (li % 3)">{{ line.name }}</span>
                <span class="ml-route">{{ line.route }}</span>
              </div>
              <div class="ml-stations">
                <span class="ml-station" v-for="(s, si) in line.keyStations" :key="si">
                  <template v-if="s.includes('换乘')"><strong>{{ s }}</strong></template>
                  <template v-else>{{ s }}</template>
                </span>
              </div>
              <div class="ml-note" v-if="line.note">{{ line.note }}</div>
            </div>
          </div>
          <div class="th-fares" v-if="plan.city.metroInfo.fares">
            <Icon name="wallet" :size="16" /> 票价：{{ plan.city.metroInfo.fares }}
          </div>
        </div>

        <!-- 打车标准 -->
        <div class="th-taxi" v-if="plan.city.taxiInfo">
          <h3 class="th-subtitle"><Icon name="taxi" :size="18" class="fs-icon" /> 打车标准</h3>
          <div class="taxi-grid">
            <div class="tx-item"><span class="tx-label">起步价</span><span class="tx-val">{{ plan.city.taxiInfo.startPrice }}</span></div>
            <div class="tx-item"><span class="tx-label">超出后</span><span class="tx-val">{{ plan.city.taxiInfo.perKm }}</span></div>
            <div class="tx-item"><span class="tx-label">等时费</span><span class="tx-val">{{ plan.city.taxiInfo.waitFee }}</span></div>
            <div class="tx-item"><span class="tx-label">燃油附加费</span><span class="tx-val">{{ plan.city.taxiInfo.fuelSurcharge }}</span></div>
          </div>
        </div>

        <!-- 距离速查表 -->
        <div class="th-distance" v-if="plan.city.distanceTable && plan.city.distanceTable.length">
          <h3 class="th-subtitle"><Icon name="map" :size="18" class="fs-icon" /> 关键距离速查</h3>
          <div class="dist-table-wrap">
            <table class="dist-table">
              <thead>
                <tr>
                  <th>路线</th>
                  <th><Icon name="taxi" :size="16" /> 打车时间</th>
                  <th><Icon name="taxi" :size="16" /> 打车费用</th>
                  <th><Icon name="metro" :size="16" /> 地铁时间</th>
                  <th><Icon name="metro" :size="16" /> 地铁费用</th>
                  <th>备注</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(d, di) in plan.city.distanceTable" :key="di">
                  <td class="dist-route">{{ d.from }} <Icon name="arrow-right" :size="14" /> {{ d.to }}</td>
                  <td>{{ d.taxiTime || '—' }}</td>
                  <td class="dist-cost">{{ d.taxiCost || '—' }}</td>
                  <td>{{ d.metroTime || '—' }}</td>
                  <td>{{ d.metroCost || '—' }}</td>
                  <td class="dist-note">{{ d.note || '' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="th-note">点击"高德导航"可查询实时路线和费用：</div>
          <div class="th-map-btns">
            <a :href="getAmapTransitGen()" target="_blank" class="btn-real btn-sm">查公交/地铁路线 <Icon name="arrow-right" :size="14" /></a>
            <a :href="getAmapTaxiGen()" target="_blank" class="btn-real btn-sm btn-outline-real">预估打车费 <Icon name="arrow-right" :size="14" /></a>
            <a :href="elink('attractionMap')" target="_blank" rel="noopener" class="btn-real btn-sm btn-outline-real">搜周边 <Icon name="arrow-right" :size="14" /></a>
          </div>
        </div>
      </section>

      <!-- 每日详细行程 -->
      <section class="g-section">
        <h2 class="g-title"><span class="g-icon"><Icon name="calendar" :size="20" /></span>{{ plan.params.days }}天详细行程</h2>
        <p class="g-desc">每个环节都有查询按钮，点击跳转到对应平台查实时信息。市内交通提供<strong>地铁/打车</strong>两种方案和预估费用。</p>
        <div v-if="!plan.dailyPlan || plan.dailyPlan.length === 0" class="empty-hint">暂无每日行程安排</div>
        <div class="day-block" v-for="(day, idx) in plan.dailyPlan" :key="idx">
          <div class="day-header">
            <div class="day-num">D{{ day.day }}</div>
            <div class="day-info">
              <div class="day-theme">{{ day.theme }}</div>
              <div class="day-date" v-if="day.date">{{ day.date }}</div>
            </div>
            <div class="day-cost">
              <div class="dc-num">≈¥{{ calcDayCost(day) }}</div>
              <div class="dc-label">当日花费参考</div>
            </div>
          </div>

          <div class="schedule">
            <div class="s-item" v-for="(item, iIdx) in (day.items || [])" :key="iIdx">
              <div class="s-time">{{ item?.time || '' }}</div>
              <div class="s-dot" :class="'dot-' + (item?.type || 'attraction')"></div>
              <div class="s-content">
                <div class="s-title-row">
                  <span class="s-name">{{ item?.title || item?.name || '未知景点' }}</span>
                  <span class="s-cost" v-if="item?.cost > 0">¥{{ item.cost }}</span>
                  <span class="s-cost free-cost" v-else-if="item.free">免费</span>
                </div>
                <div class="s-desc" v-if="item.desc">{{ item.desc }}</div>
                <div class="s-links" v-if="item.links && item.links.length">
                  <a
                    v-for="(link, li) in item.links"
                    :key="li"
                    :href="link.url"
                    target="_blank"
                    class="s-link"
                    :class="link.type === 'primary' ? 's-link-primary' : 's-link-normal'"
                  >{{ link.label }}</a>
                </div>
                <!-- 景点博主详情 -->
                <template v-if="(item.type === 'attraction') && (item.bestTime || item.photoSpot || item.playTip || item.avoidTip)">
                  <div class="blogger-detail" @click="toggleDetail(item)">
                    <span class="blogger-toggle"><template v-if="expandedItems[item.title]">收起攻略 <Icon name="chevron-up" :size="14" /></template><template v-else>查看攻略详情 <Icon name="chevron-down" :size="14" /></template></span>
                  </div>
                  <div v-if="expandedItems[item.title]" class="blogger-info">
                    <div v-if="item.bestTime" class="blogger-row">
                      <span class="blogger-label"><Icon name="clock" :size="16" /> 最佳时间</span>
                      <span>{{ item.bestTime }}</span>
                    </div>
                    <div v-if="item.photoSpot" class="blogger-row">
                      <span class="blogger-label"><Icon name="camera" :size="16" /> 拍照机位</span>
                      <span>{{ item.photoSpot }}</span>
                    </div>
                    <div v-if="item.playTip" class="blogger-row">
                      <span class="blogger-label"><Icon name="pin" :size="16" /> 怎么玩</span>
                      <span>{{ item.playTip }}</span>
                    </div>
                    <div v-if="item.avoidTip" class="blogger-row warn">
                      <span class="blogger-label"><Icon name="alert-triangle" :size="16" /> 避坑</span>
                      <span>{{ item.avoidTip }}</span>
                    </div>
                  </div>
                </template>
                <!-- 美食博主详情 -->
                <template v-if="item.type === 'food' && (item.mustOrder || item.whyGood || item.avoidTip)">
                  <div class="blogger-detail" @click="toggleDetail(item)">
                    <span class="blogger-toggle"><template v-if="expandedItems[item.title]">收起攻略 <Icon name="chevron-up" :size="14" /></template><template v-else>查看攻略详情 <Icon name="chevron-down" :size="14" /></template></span>
                  </div>
                  <div v-if="expandedItems[item.title]" class="blogger-info">
                    <div v-if="item.mustOrder" class="blogger-row">
                      <span class="blogger-label"><Icon name="food" :size="16" /> 必点</span>
                      <span>{{ item.mustOrder }}</span>
                    </div>
                    <div v-if="item.whyGood" class="blogger-row">
                      <span class="blogger-label"><Icon name="lightbulb" :size="16" /> 推荐理由</span>
                      <span>{{ item.whyGood }}</span>
                    </div>
                    <div v-if="item.avoidTip" class="blogger-row warn">
                      <span class="blogger-label"><Icon name="alert-triangle" :size="16" /> 避雷</span>
                      <span>{{ item.avoidTip }}</span>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>

        <!-- 备用景点 -->
        <div class="backup-section" v-if="plan.backupPaid && plan.backupPaid.length">
          <h3 class="backup-title"><Icon name="list" :size="18" class="fs-icon" /> 备用景点（如果时间充裕可以去）</h3>
          <div class="backup-list">
            <div class="backup-item" v-for="(a,i) in plan.backupPaid" :key="i">
              <span class="backup-name">{{ a.name || '未知景点' }}</span>
              <span class="backup-price">¥{{ a.fullPrice }}起</span>
              <span class="backup-tips">{{ a.tips }}</span>
              <a :href="getAmapSearchUrl(a.name, plan.city.name)" target="_blank" rel="noopener" class="s-link s-link-normal">高德搜周边</a>
            </div>
          </div>
          <p class="backup-note">以上景点未纳入预算，如果行程有空余可以临时添加。</p>
        </div>

        <!-- 更多免费景点推荐 -->
        <div class="backup-section" v-if="plan.city.freeAttractions && plan.city.freeAttractions.length > 8">
          <h3 class="backup-title"><Icon name="check-circle" :size="18" class="fs-icon" /> 更多免费景点（随便逛不花钱）</h3>
          <div class="backup-tags">
            <a v-for="(item,i) in plan.city.freeAttractions.slice(8)" :key="i"
              :href="`https://ditu.amap.com/search?query=${encodeURIComponent((typeof item === 'string' ? item : item.name).replace(/\(.+?\)/g, ''))}&city=${encodeURIComponent(plan.city.name)}`"
              target="_blank"
              class="backup-tag"
            >{{ (typeof item === 'string' ? item : item.name).replace(/\(.+?\)/g, '') }}</a>
          </div>
        </div>
      </section>

      <!-- 市内交通说明 -->
      <section class="g-section">
        <h2 class="g-title"><span class="g-icon"><Icon name="metro" :size="20" /></span>市内交通方案</h2>
        <p class="g-desc">每个地点之间都可以通过高德地图查询具体路线，以下是两种常用方式对比：</p>
        <div class="transport-compare">
          <div class="tc-card tc-metro">
            <div class="tc-icon"><Icon name="metro" :size="20" /></div>
            <div class="tc-title">地铁/公交</div>
            <div class="tc-cost">¥2-7/次</div>
            <div class="tc-time">15-45分钟</div>
            <div class="tc-pros"><Icon name="check" :size="14" /> 便宜不堵车<br><Icon name="check" :size="14" /> 覆盖主要景点</div>
            <a :href="getAmapTransitGen()" target="_blank" class="btn-real btn-sm">高德查公交路线 <Icon name="arrow-right" :size="14" /></a>
          </div>
          <div class="tc-card tc-taxi">
            <div class="tc-icon"><Icon name="taxi" :size="20" /></div>
            <div class="tc-title">打车/网约车</div>
            <div class="tc-cost">¥12-40/次</div>
            <div class="tc-time">10-30分钟</div>
            <div class="tc-pros"><Icon name="check" :size="14" /> 省时省力<br><Icon name="check" :size="14" /> 多人拼车划算</div>
            <a :href="getAmapTaxiGen()" target="_blank" class="btn-real btn-sm">高德预估打车费 <Icon name="arrow-right" :size="14" /></a>
          </div>
          <div class="tc-card tc-walk">
            <div class="tc-icon"><Icon name="walk" :size="20" /></div>
            <div class="tc-title">步行/共享单车</div>
            <div class="tc-cost">¥0-2</div>
            <div class="tc-time">10-30分钟</div>
            <div class="tc-pros"><Icon name="check" :size="14" /> 免费最省钱<br><Icon name="check" :size="14" /> 随走随停逛城市</div>
            <a :href="elink('attractionMap')" target="_blank" rel="noopener" class="btn-real btn-sm btn-outline-real">高德查周边 <Icon name="arrow-right" :size="14" /></a>
          </div>
        </div>
        <div class="g-note">
          <strong><Icon name="lightbulb" :size="16" /> 建议：</strong>每天市内交通预算约¥{{ plan.localMetroPerDay + plan.localTaxiBudget }}（地铁¥{{ plan.localMetroPerDay }}+打车¥{{ plan.localTaxiBudget }}备用）。下载高德地图APP，支持实时公交到站信息、骑行路线、打车叫车一站式解决。
        </div>
      </section>

      <!-- 预算明细 -->
      <section class="g-section">
        <h2 class="g-title"><span class="g-icon"><Icon name="wallet" :size="20" /></span>预算明细（总计约 ¥{{ formatMoney(plan.totalEstimated) }}）</h2>
        <p class="g-desc">所有费用均为参考估算，实际花费以预订时平台显示为准，预留100-200元应急备用金。</p>
        <div class="budget-box">
          <div class="b-bar-group" v-for="(b,i) in budgetBars" :key="i">
            <div class="b-label-row">
              <span class="b-name">{{ b.icon }} {{ b.name }}</span>
              <span class="b-val">¥{{ b.value }}</span>
            </div>
            <div class="b-bar">
              <div class="b-fill" :style="{ width: b.percent + '%', background: b.color }">{{ b.percent }}%</div>
            </div>
            <div class="b-desc">{{ b.desc }}</div>
          </div>
          <div class="b-total">
            <div>
              <div class="b-total-label">预估总花费（人均）</div>
              <div class="b-total-sub">日均约 ¥{{ formatMoney(plan.totalEstimated / Math.max(1, plan.params?.days)) }}</div>
            </div>
            <div class="b-total-val">¥{{ formatMoney(plan.totalEstimated) }}</div>
          </div>
          <div class="b-result" :class="plan.budgetRemaining >= 0 ? 'b-good' : 'b-bad'">
            <span class="b-res-icon"><Icon v-if="plan.budgetRemaining >= 0" name="check" :size="16" /><Icon v-else name="alert-triangle" :size="16" /></span>
            <span>
              <template v-if="plan.budgetRemaining >= 0">预算结余约 ¥{{ formatMoney(plan.budgetRemaining) }}，可用于美食/特产/应急</template>
              <template v-else>超出预算 ¥{{ formatMoney(Math.abs(plan.budgetRemaining)) }}，建议：①选夕发朝至卧铺省1晚住宿；②减少付费景点；③增加预算</template>
            </span>
          </div>
        </div>
      </section>

      <!-- 景点大全 -->
      <section class="g-section attraction-db-section" v-if="allAttractionsList.length">
        <h2 class="g-title"><span class="g-icon"><Icon name="landmark" :size="20" /></span>{{ plan.city.name }}景点大全</h2>
        <p class="g-desc">汇总该城市所有景点信息，已入选行程的景点会标记"已入选行程"。</p>

        <!-- 已选景点 -->
        <div class="db-subtitle" v-if="!showAllAttractions"><Icon name="pin" :size="16" /> 已入选行程的景点</div>
        <div class="attr-db-grid" v-if="!showAllAttractions">
          <a
            v-for="(a, ai) in planAttractions"
            :key="'sel-'+ai"
            class="attr-db-card attr-db-selected"
            :href="getAmapSearchUrl(a.name, plan.city.name)"
            target="_blank"
          >
            <div class="attr-db-name">{{ a.name || '未知景点' }}</div>
            <div class="attr-db-tags">
              <span class="attr-db-tag tag-free">免费</span>
              <span class="attr-db-tag tag-selected">已入选行程</span>
              <span class="attr-db-tag tag-book" v-if="a.bookable">需预约</span>
            </div>
            <div class="attr-db-tip" v-if="a.playTip">{{ a.playTip }}</div>
          </a>
        </div>
        <div class="db-expand-row" v-if="!showAllAttractions && allAttractionsList.length > planAttractions.length">
          <button class="db-expand-btn" @click="showAllAttractions = true">
            展开查看全部 {{ allAttractionsList.length }} 个景点 <Icon name="chevron-down" :size="14" />
          </button>
        </div>

        <!-- 全部景点 -->
        <template v-if="showAllAttractions">
          <!-- 免费景点 -->
          <div class="db-subtitle" v-if="freeAttractionsNormalized.length"><Icon name="check-circle" :size="16" /> 免费景点（{{ freeAttractionsNormalized.length }}个）</div>
          <div class="attr-db-grid">
            <a
              v-for="(a, ai) in freeAttractionsNormalized"
              :key="'free-'+ai"
              class="attr-db-card"
              :class="{ 'attr-db-selected': isInPlan(a.name) }"
              :href="getAmapSearchUrl(a.name, plan.city.name)"
              target="_blank"
            >
              <div class="attr-db-name">{{ a.name || '未知景点' }}</div>
              <div class="attr-db-tags">
                <span class="attr-db-tag tag-free">免费</span>
                <span class="attr-db-tag tag-selected" v-if="isInPlan(a.name)">已入选行程</span>
                <span class="attr-db-tag tag-book" v-if="a.bookable">需预约</span>
              </div>
              <div class="attr-db-tip" v-if="isInPlan(a.name) && a.playTip">{{ a.playTip }}</div>
              <div class="attr-db-tip" v-else-if="a.playTip">{{ a.playTip }}</div>
              <div class="attr-db-tip attr-db-desc" v-else-if="a.desc">{{ a.desc }}</div>
            </a>
          </div>

          <!-- 付费景点 -->
          <div class="db-subtitle" v-if="paidAttractionsList.length"><Icon name="wallet" :size="16" /> 付费景点（{{ paidAttractionsList.length }}个）</div>
          <div class="attr-db-grid">
            <a
              v-for="(a, ai) in paidAttractionsList"
              :key="'paid-'+ai"
              class="attr-db-card"
              :class="{ 'attr-db-selected': isInPlan(a.name) }"
              :href="getAmapSearchUrl(a.name, plan.city.name)"
              target="_blank"
            >
              <div class="attr-db-name">{{ a.name || '未知景点' }}</div>
              <div class="attr-db-tags">
                <span class="attr-db-tag tag-paid">¥{{ a.fullPrice }}起</span>
                <span class="attr-db-tag tag-fullprice" v-if="a.studentPrice && a.studentPrice < a.fullPrice">学生¥{{ a.studentPrice }}</span>
                <span class="attr-db-tag tag-selected" v-if="isInPlan(a.name)">已入选行程</span>
                <span class="attr-db-tag tag-book" v-if="a.bookable">需预约</span>
              </div>
              <div class="attr-db-tip" v-if="isInPlan(a.name) && a.playTip">{{ a.playTip }}</div>
              <div class="attr-db-tip" v-else-if="a.tips">{{ a.tips }}</div>
              <div class="attr-db-tip" v-else-if="a.playTip">{{ a.playTip }}</div>
            </a>
          </div>

          <div class="db-expand-row">
            <button class="db-expand-btn db-collapse-btn" @click="showAllAttractions = false">
              收起 <Icon name="chevron-up" :size="14" />
            </button>
          </div>
        </template>
      </section>

      <!-- 美食大全 -->
      <section class="g-section food-db-section" v-if="foodDbAll.length">
        <h2 class="g-title"><span class="g-icon"><Icon name="food" :size="20" /></span>{{ plan.city.name }}美食大全</h2>
        <p class="g-desc">按推荐等级分类，帮你快速找到想吃的。</p>

        <!-- 默认只显示必吃 -->
        <template v-if="!showAllFood">
          <div class="db-subtitle"><Icon name="flame" :size="16" /> 必吃（来了一定要尝）</div>
          <div class="food-db-grid">
            <div v-for="(f, fi) in foodDbMust" :key="'fm-'+fi" class="food-db-card">
              <div class="food-db-header">
                <span class="food-db-emoji"><Icon :name="getFoodEmoji(f.name, fi)" :size="22" /></span>
                <span class="food-db-name">{{ f.name }}</span>
                <span class="food-db-price">¥{{ f.price }}起</span>
              </div>
              <div class="food-db-where" v-if="f.where"><Icon name="pin" :size="14" /> {{ f.where }}</div>
              <div class="food-db-why" v-if="f.whyGood"><Icon name="lightbulb" :size="14" /> {{ f.whyGood }}</div>
              <div class="food-db-must" v-if="f.mustOrder"><Icon name="food" :size="14" /> 必点：{{ f.mustOrder }}</div>
              <div class="food-db-avoid" v-if="f.avoidTip"><Icon name="alert-triangle" :size="14" /> 避坑：{{ f.avoidTip }}</div>
              <div class="food-db-tags-row">
                <span class="food-db-level food-db-level-must"><Icon name="flame" :size="14" /> 必吃</span>
              </div>
            </div>
          </div>
          <div class="db-expand-row" v-if="foodDbAll.length > foodDbMust.length">
            <button class="db-expand-btn" @click="showAllFood = true">
              展开查看全部美食（共{{ foodDbAll.length }}个） <Icon name="chevron-down" :size="14" />
            </button>
          </div>
        </template>

        <!-- 全部美食 -->
        <template v-if="showAllFood">
          <!-- 必吃 -->
          <div class="db-subtitle" v-if="foodDbMust.length"><Icon name="flame" :size="16" /> 必吃（来了一定要尝）</div>
          <div class="food-db-grid">
            <div v-for="(f, fi) in foodDbMust" :key="'fm2-'+fi" class="food-db-card">
              <div class="food-db-header">
                <span class="food-db-emoji"><Icon :name="getFoodEmoji(f.name, fi)" :size="22" /></span>
                <span class="food-db-name">{{ f.name }}</span>
                <span class="food-db-price">¥{{ f.price }}起</span>
              </div>
              <div class="food-db-where" v-if="f.where"><Icon name="pin" :size="14" /> {{ f.where }}</div>
              <div class="food-db-why" v-if="f.whyGood"><Icon name="lightbulb" :size="14" /> {{ f.whyGood }}</div>
              <div class="food-db-must" v-if="f.mustOrder"><Icon name="food" :size="14" /> 必点：{{ f.mustOrder }}</div>
              <div class="food-db-avoid" v-if="f.avoidTip"><Icon name="alert-triangle" :size="14" /> 避坑：{{ f.avoidTip }}</div>
              <div class="food-db-tags-row">
                <span class="food-db-level food-db-level-must"><Icon name="flame" :size="14" /> 必吃</span>
              </div>
            </div>
          </div>

          <!-- 本地宝藏 -->
          <div class="db-subtitle" v-if="foodDbLocal.length"><Icon name="gem" :size="16" /> 本地宝藏</div>
          <div class="food-db-grid">
            <div v-for="(f, fi) in foodDbLocal" :key="'fl-'+fi" class="food-db-card food-db-card-local">
              <div class="food-db-header">
                <span class="food-db-emoji"><Icon :name="getFoodEmoji(f.name, fi + 10)" :size="22" /></span>
                <span class="food-db-name">{{ f.name }}</span>
                <span class="food-db-price">¥{{ f.price }}起</span>
              </div>
              <div class="food-db-where" v-if="f.where"><Icon name="pin" :size="14" /> {{ f.where }}</div>
              <div class="food-db-why" v-if="f.whyGood"><Icon name="lightbulb" :size="14" /> {{ f.whyGood }}</div>
              <div class="food-db-must" v-if="f.mustOrder"><Icon name="food" :size="14" /> 必点：{{ f.mustOrder }}</div>
              <div class="food-db-avoid" v-if="f.avoidTip"><Icon name="alert-triangle" :size="14" /> 避坑：{{ f.avoidTip }}</div>
              <div class="food-db-tags-row">
                <span class="food-db-level food-db-level-local"><Icon name="gem" :size="14" /> 本地宝藏</span>
              </div>
            </div>
          </div>

          <!-- 学生党私藏 -->
          <div class="db-subtitle" v-if="foodDbHidden.length"><Icon name="eye-off" :size="16" /> 学生党私藏</div>
          <div class="food-db-grid">
            <div v-for="(f, fi) in foodDbHidden" :key="'fh-'+fi" class="food-db-card food-db-card-hidden">
              <div class="food-db-header">
                <span class="food-db-emoji"><Icon :name="getFoodEmoji(f.name, fi + 20)" :size="22" /></span>
                <span class="food-db-name">{{ f.name }}</span>
                <span class="food-db-price">¥{{ f.price }}起</span>
              </div>
              <div class="food-db-where" v-if="f.where"><Icon name="pin" :size="14" /> {{ f.where }}</div>
              <div class="food-db-why" v-if="f.whyGood"><Icon name="lightbulb" :size="14" /> {{ f.whyGood }}</div>
              <div class="food-db-must" v-if="f.mustOrder"><Icon name="food" :size="14" /> 必点：{{ f.mustOrder }}</div>
              <div class="food-db-avoid" v-if="f.avoidTip"><Icon name="alert-triangle" :size="14" /> 避坑：{{ f.avoidTip }}</div>
              <div class="food-db-tags-row">
                <span class="food-db-level food-db-level-hidden"><Icon name="eye-off" :size="14" /> 学生党私藏</span>
              </div>
            </div>
          </div>

          <div class="db-expand-row">
            <button class="db-expand-btn db-collapse-btn" @click="showAllFood = false">
              收起 <Icon name="chevron-up" :size="14" />
            </button>
          </div>
        </template>
      </section>

      <!-- 避坑提示 -->
      <section class="g-section" v-if="plan.tips && plan.tips.length">
        <h2 class="g-title"><span class="g-icon"><Icon name="alert-triangle" :size="20" /></span>避坑提示（出发前必看）</h2>
        <div class="tips-grid">
          <div class="tip-card" v-for="(t,i) in plan.tips" :key="i" :class="'tip-' + t.level">
            <span class="tip-tag">{{ t.level === 'high' ? '重要' : t.level === 'medium' ? '提醒' : '建议' }}</span>
            <div class="tip-body">
              <strong>{{ t.title }}</strong>
              <p>{{ t.content }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 所有平台入口汇总 -->
      <section class="g-section">
        <h2 class="g-title"><span class="g-icon"><Icon name="smartphone" :size="20" /></span>官方平台大全</h2>
        <p class="g-desc">所有信息以官方平台实时数据为准，出发前务必再次核对：</p>
        <div class="all-platforms">
          <a :href="elink('trainAll')" target="_blank" rel="noopener" class="ap-item">
            <span class="ap-ic"><Icon name="train" :size="16" /></span>
            <span class="ap-n">12306</span>
            <span class="ap-d">火车票·官方</span>
          </a>
          <a :href="elink('hotelCtrip')" target="_blank" rel="noopener" class="ap-item">
            <span class="ap-ic"><Icon name="hotel" :size="16" /></span>
            <span class="ap-n">携程</span>
            <span class="ap-d">酒店预订</span>
          </a>
          <a :href="elink('hotelAmap')" target="_blank" rel="noopener" class="ap-item">
            <span class="ap-ic"><Icon name="map" :size="16" /></span>
            <span class="ap-n">高德</span>
            <span class="ap-d">搜附近酒店</span>
          </a>
          <a :href="elink('attractionMap')" target="_blank" rel="noopener" class="ap-item">
            <span class="ap-ic"><Icon name="map" :size="16" /></span>
            <span class="ap-n">高德地图</span>
            <span class="ap-d">路线·导航</span>
          </a>
        </div>
        <div class="g-note" style="margin-top:16px">
          <strong><Icon name="document" :size="16" /> 数据说明：</strong>{{ plan.dataSource }}。本攻略提供的是<strong>行程规划框架和参考价格</strong>，具体车次时间、票价、酒店空房、餐厅营业状态、公交路线都可能随时变化，<strong>请务必通过上述官方平台查询并完成预订</strong>。
        </div>
      </section>

      <!-- 操作按钮 -->
      <div class="action-bar">
        <button class="btn btn-outline" @click="$router.back()">← 修改规划</button>
        <button class="btn btn-outline" @click="goReplan">重新规划</button>
        <button class="btn btn-primary" @click="saveTrip" v-if="userStore.isLoggedIn && !isSaved">
          <Icon name="save" :size="16" /> 保存到我的行程
        </button>
        <button class="btn btn-primary" v-else-if="isSaved" disabled><Icon name="check" :size="16" /> 已保存</button>
      </div>
    </div>
  </div>

  <!-- 空状态 -->
  <div class="empty-state container" v-else>
    <div class="empty-icon"><Icon name="map" :size="48" /></div>
    <h2>还没有生成行程</h2>
    <p class="ep-text">先去规划你的穷游之旅吧</p>
    <button class="btn btn-primary" @click="$router.push('/')">开始规划</button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import Icon from '../components/Icon.vue'
import { useRouter } from 'vue-router'
import { usePlanStore } from '../stores/plan'
import { useUserStore } from '../stores/user'
import { getAmapTransitUrl, getAmapTaxiUrl, getAmapSearchUrl, getHotelUrl, getTrainUrl, getWeatherUrl, queryTrainTicket } from '../utils/api'
import { searchHotel } from '../utils/amap'

const router = useRouter()
const planStore = usePlanStore()
const userStore = useUserStore()

const isSaved = ref(false)
const expandedItems = ref({})
const toggleDetail = (item) => {
  expandedItems.value = { ...expandedItems.value, [item.title]: !expandedItems.value[item.title] }
}
const plan = computed(() => planStore.currentPlan)

// 12306 实时查询
const trainLoading = ref(false)
const trainResult = ref(null)
const trainQueryMsg = ref('')

async function loadTrains() {
  if (!plan.value || trainLoading.value) return
  const departure = plan.value.params?.departure || ''
  const destination = plan.value.city?.name || ''
  if (!departure || !destination) return
  trainLoading.value = true
  trainQueryMsg.value = '正在连接12306...'
  try {
    const data = await queryTrainTicket(departure, destination, plan.value.params?.startDate)
    trainResult.value = data
    if (!data.supported) {
      trainQueryMsg.value = data.message || '暂不支持，请去12306查询'
    } else if (data.trains.length === 0) {
      trainQueryMsg.value = '未查到车次'
    } else {
      trainQueryMsg.value = ''
    }
  } catch (e) {
    trainQueryMsg.value = '查询失败，请直接去12306查询'
  }
  trainLoading.value = false
}

// 页面加载后自动查询火车时刻表
onMounted(() => {
  if (plan.value && !plan.value.isLocalTrip) {
    nextTick(() => loadTrains())
  }
})

// 景点大全 / 美食大全 展开/收起
const showAllAttractions = ref(false)
const showAllFood = ref(false)

// 从行程中提取已选景点名称集合
const planAttractionNames = computed(() => {
  if (!plan.value?.dailyPlan) return new Set()
  const names = new Set()
  plan.value.dailyPlan.forEach(day => {
    if (Array.isArray(day?.items)) {
      day.items.forEach(item => {
        if (item.type === 'attraction') {
          names.add(item.title)
        }
      })
    }
  })
  return names
})

// 判断景点是否在行程中
function isInPlan(name) {
  return planAttractionNames.value.has(name)
}

// 行程中已选的景点（归一化为对象数组）
const planAttractions = computed(() => {
  if (!plan.value?.city) return []
  const names = planAttractionNames.value
  const result = []
  // 从免费景点中匹配
  const freeList = plan.value.city.freeAttractions || []
  freeList.forEach(a => {
    const obj = typeof a === 'string' ? parseSimpleAttraction(a) : a
    if (names.has(obj.name)) result.push(obj)
  })
  // 从付费景点中匹配
  const paidList = plan.value.city.paidAttractions || []
  paidList.forEach(a => {
    if (typeof a === 'object' && names.has(a.name)) result.push(a)
  })
  return result
})

// 解析简单字符串格式的景点（如 '五大道(万国建筑群，街区免费漫步，洋楼拍照)'）
function parseSimpleAttraction(str) {
  const match = str.match(/^(.+?)[\((（](.+?)[)\)）]/)
  if (match) {
    return { name: match[1].trim(), desc: match[2].trim() }
  }
  return { name: str.trim() }
}

// 归一化免费景点（统一为对象格式）
const freeAttractionsNormalized = computed(() => {
  if (!plan.value?.city?.freeAttractions) return []
  return plan.value.city.freeAttractions.map(a => {
    if (typeof a === 'string') return parseSimpleAttraction(a)
    if (a.name) return { ...a }
    // 对象但没有 name 字段，尝试从其他字段提取
    return { name: a.title || a.desc || '未知景点', ...a }
  })
})

// 付费景点列表
const paidAttractionsList = computed(() => {
  if (!plan.value?.city?.paidAttractions) return []
  return plan.value.city.paidAttractions.filter(a => typeof a === 'object')
})

// 所有景点合并列表（用于计数和空判断）
const allAttractionsList = computed(() => {
  return [...freeAttractionsNormalized.value, ...paidAttractionsList.value]
})

// 美食大全数据
const foodDbAll = computed(() => {
  return plan.value?.city?.foodRecommend || []
})
const foodDbMust = computed(() => foodDbAll.value.filter(f => f.level === 'must' || f.level === 'seasonal'))
const foodDbLocal = computed(() => foodDbAll.value.filter(f => f.level === 'local'))
const foodDbHidden = computed(() => foodDbAll.value.filter(f => f.level === 'hidden'))

// 住宿类型中文标签
const accomTypeLabel = computed(() => {
  if (!plan.value) return '住宿'
  const type = plan.value.params?.accomType
  const map = { hostel: '青旅', homestay: '民宿', economy: '经济酒店', hotel: '酒店' }
  return map[type] || '住宿'
})

// 高德POI搜索酒店详情（地址、电话、评分）
const hotelDetails = ref({}) // { hotelName: { address, tel, rating, cost } }

// 获取酒店列表后异步加载高德POI数据
const loadHotelDetails = async () => {
  if (!plan.value?.city?.hostelExamples?.length) return
  const city = plan.value.city.name
  const hotels = plan.value.city.hostelExamples.slice(0, 5)
  const details = { ...hotelDetails.value }
  const promises = hotels.map(async (h) => {
    const fullName = h.split('·')[0].trim().replace(/[()（）]/g, '')
    try {
      const detail = await searchHotel(fullName, city)
      if (detail) {
        details[fullName] = detail
      }
    } catch (e) { /* 静默失败，不影响页面 */ }
  })
  await Promise.allSettled(promises)
  hotelDetails.value = details // 整体替换触发响应式
}

// 根据住宿偏好从hostelExamples中智能推荐5个酒店
const displayHotels = computed(() => {
  if (!plan.value || !plan.value.city?.hostelExamples?.length) return []
  const pref = plan.value.params?.locationPref || 'metro'
  const cityName = plan.value.city.name
  const hubs = plan.value.city.transportHubs || []

  // 位置关键词映射
  const prefKeywords = {
    metro: ['地铁', '轻轨', '西安路', '火车站', '中山', '青泥洼'],
    downtown: ['市中心', '中山', '青泥洼', '天津街', '星海'],
    station: ['火车站', '大连站', '北站', '东站'],
    scenic: ['星海', '滨海', '老虎滩', '海景', '棒棰岛'],
    cheap: ['经济', '汉庭', '如家', '7天', '速8', '锦江', '大学', '沙河口', '甘井子']
  }
  const keywords = prefKeywords[pref] || []

  // 给每个酒店评分（名称匹配关键词得高分）
  const scored = plan.value.city.hostelExamples.map(h => {
    const fullName = h.split('·')[0].trim() // 完整酒店名含分店，如"汉庭酒店(北京天坛南门店)"
    const shortName = fullName.split('(')[0].trim() // 品牌名，如"汉庭酒店"
    const paren = h.match(/\((.+?)\)/)?.[1] || '' // 分店信息，如"北京天坛南门店"
    const fullText = h
    let score = 0
    keywords.forEach(kw => {
      if (fullText.includes(kw)) score += 10
    })
    // 火车站附近的住宿在 station 偏好下加分
    if (pref === 'station') {
      hubs.forEach(hub => {
        const hubShort = hub.split('(')[0]
        if (fullText.includes(hubShort)) score += 15
      })
    }
    return { raw: h, fullName, shortName, location: paren, score }
  })

  // 按分数排序
  scored.sort((a, b) => b.score - a.score)

  // 生成推荐列表（最多5个）
  const city = plan.value.city
  const results = scored.slice(0, 5).map((item, idx) => {
    // 如果原始数据中有括号地址信息就用，否则根据偏好生成
    let location = item.location || getLocationByPref(pref, city)
    let reason = ''
    if (item.score > 0 && idx === 0) reason = getReasonByPref(pref)
    else if (item.score > 0) reason = getReasonByPref(pref)
    // 价格区间
    const priceRange = `${city.hostelPrice?.min || 40}-${city.hostelPrice?.max || 70}`
    return {
      name: item.fullName,     // 显示完整名（含分店），如"汉庭酒店(北京天坛南门店)"
      searchName: item.fullName.replace(/[()（）]/g, ''), // 搜索名去掉括号，如"汉庭酒店北京天坛南门店"
      amapUrl: getAmapSearchUrl(item.fullName.replace(/[()（）]/g, ''), city.name), // 高德精确搜索该酒店
      location,
      reason: reason || (idx === 0 ? '口碑最佳，评分最高' : ''),
      priceRange
    }
  })

  return results
})

function getLocationByPref(pref, city) {
  const hubs = city.transportHubs || []
  const hub = hubs[0]?.split('(')[0] || city.name + '站'
  switch (pref) {
    case 'metro': return `${city.name}地铁沿线（${hub}附近）`
    case 'downtown': return `${city.name}市中心商圈`
    case 'station': return `${hub}附近`
    case 'scenic': return `靠近${(typeof city.freeAttractions?.[0] === 'string' ? city.freeAttractions[0] : city.freeAttractions?.[0]?.name)?.split('(')[0] || '主要景区'}`
    case 'cheap': return `大学/居民区（性价比最高）`
    default: return `${city.name}市区`
  }
}

function getReasonByPref(pref) {
  switch (pref) {
    case 'metro': return '地铁直达，去哪里都方便'
    case 'downtown': return '逛街吃饭就在楼下'
    case 'station': return '到站即到，不用转车'
    case 'scenic': return '出门就是景点，步行可达'
    case 'cheap': return '价格最优，学生党首选'
    default: return ''
  }
}

// 获取高德搜索到的酒店详情
function getHotelDetail(searchName) {
  return hotelDetails.value[searchName] || null
}

// 获取火车票链接（兼容组合模式）
function getTrainLink() {
  if (!plan.value) return '#'
  const links = plan.value.externalLinks
  if (!links) return '#'
  if (links.trainHighSpeed && typeof links.trainHighSpeed === 'string') {
    return links.trainHighSpeed
  }
  if (links.train && Array.isArray(links.train) && links.train.length > 0) {
    return links.train[0].url
  }
  return '#'
}

// 安全获取外部链接（防止externalLinks不存在时报错）
const extLinks = computed(() => plan.value?.externalLinks || {})
function elink(key) {
  return extLinks.value[key] || '#'
}

// 携程搜索具体酒店URL（用百度搜索"酒店名 携程"，直达携程详情页）
function getHotelSearchUrl(hotelName) {
  if (!plan.value) return '#'
  return `https://www.baidu.com/s?wd=${encodeURIComponent(hotelName + ' 携程')}`
}

// 携程酒店列表URL（根据住宿类型）
function getHotelListUrl() {
  if (!plan.value) return '#'
  const city = plan.value.city.name
  const type = plan.value.params?.accomType
  const kwMap = { hostel: '青年旅舍', homestay: '民宿', economy: '经济型酒店', hotel: '' }
  const kw = kwMap[type] || ''
  return `https://hotels.ctrip.com/hotels/?countryId=1&city=${encodeURIComponent(city)}${kw ? '&keyword=' + encodeURIComponent(kw) : ''}`
}

// 舒适酒店携程URL
function getComfortHotelUrl() {
  if (!plan.value) return '#'
  return `https://hotels.ctrip.com/hotels/?countryId=1&city=${encodeURIComponent(plan.value.city.name)}&keyword=${encodeURIComponent('舒适型酒店')}`
}

// 天气图标映射
function getWeatherIcon(weather) {
  if (!weather) return 'cloud-sun'
  if (weather.includes('晴')) return 'sun'
  if (weather.includes('多云')) return 'cloud-sun'
  if (weather.includes('阴')) return 'cloud'
  if (weather.includes('小雨') || weather.includes('阵雨') || weather.includes('雷阵雨')) return 'cloud-rain'
  if (weather.includes('中雨') || weather.includes('大雨') || weather.includes('暴雨')) return 'cloud-rain'
  if (weather.includes('雪')) return 'cloud-snow'
  if (weather.includes('雾') || weather.includes('霾')) return 'cloud-fog'
  if (weather.includes('风') || weather.includes('沙')) return 'cloud-fog'
  return 'cloud-sun'
}

// 预算条形图
const budgetBars = computed(() => {
  if (!plan.value || !plan.value.budgetBreakdown) return []
  const items = plan.value.budgetBreakdown
  const total = plan.value.totalEstimated || 0
  const colors = ['#0ea5e9', '#8b5cf6', '#f59e0b', '#10b981', '#ec4899']
  return items.map((item, i) => ({
    ...item,
    value: item.value || 0,
    percent: Math.round((item.value || 0) / Math.max(1, total) * 100),
    color: colors[i] || '#94a3b8'
  }))
})

// 安全金额格式化
function formatMoney(val) {
  if (typeof val !== 'number' || isNaN(val)) return '--'
  return Math.round(val)
}

function calcDayCost(day) {
  let total = 0
  if (Array.isArray(day?.items)) {
    day.items.forEach(item => {
      if (item.cost && typeof item.cost === 'number') total += item.cost
    })
  }
  const days = Math.max(1, plan.value?.params?.days || 1)
  const accom = plan.value?.accomCost || 0
  const food = plan.value?.foodCost || 0
  const trans = plan.value?.localTransportCost || 0
  const fixedPerDay = Math.round((accom + food + trans) / days)
  return total + fixedPerDay
}

function getFoodEmoji(name, idx) {
  if (name.includes('面') || name.includes('粉')) return 'food'
  if (name.includes('火锅')) return 'food'
  if (name.includes('烤') || name.includes('串')) return 'pizza'
  if (name.includes('饺') || name.includes('包')) return 'food'
  if (name.includes('鸭') || name.includes('鸡') || name.includes('肉') || name.includes('骨')) return 'food'
  if (name.includes('鱼') || name.includes('虾') || name.includes('蟹') || name.includes('蛤') || name.includes('蚬') || name.includes('海鲜') || name.includes('鱿鱼') || name.includes('鲅鱼')) return 'food'
  if (name.includes('豆腐') || name.includes('糕') || name.includes('饼') || name.includes('焖子')) return 'food'
  if (name.includes('樱桃') || name.includes('水果')) return 'food'
  const icons = ['food', 'food', 'food', 'pizza', 'food', 'food', 'food', 'food']
  return icons[idx % icons.length]
}

function getAmapTransitGen() {
  if (!plan.value) return '#'
  return getAmapTransitUrl(plan.value.city.transportHubs[0] || plan.value.city.name + '站', '市中心', plan.value.city.name)
}
function getAmapTaxiGen() {
  if (!plan.value) return '#'
  return getAmapTaxiUrl(plan.value.city.transportHubs[0] || plan.value.city.name + '站', '市中心', plan.value.city.name)
}
function searchFoodUrl(s) {
  if (!plan.value) return '#'
  return `https://ditu.amap.com/search?query=${encodeURIComponent(plan.value.city.name + ' ' + s)}&city=${encodeURIComponent(plan.value.city.name)}`
}

const saveTrip = async () => {
  if (plan.value && userStore.isLoggedIn) {
    const params = planStore.planParams || plan.value.params
    const ok = await userStore.saveTrip(plan.value, params)
    if (ok) {
      isSaved.value = true
    } else {
      alert('保存失败，请重试')
    }
  }
}

const goReplan = () => {
  const p = plan.value?.params
  if (p?.departure && p?.destination) {
    router.push({ name: 'Plan', query: {
      departure: p.departure,
      destination: p.destination,
      days: p.days,
      budget: p.budget
    }})
  } else {
    router.push('/')
  }
}

onMounted(() => {
  isSaved.value = false
  loadHotelDetails()
})
</script>

<style scoped>
.guide-page { padding-bottom: 60px; background: var(--bg); min-height: 100vh; }
.container { max-width: 960px; margin: 0 auto; padding: 0 24px; }

/* ===== Hero ===== */
.guide-hero {
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%);
  color: white;
  padding: 56px 0 48px;
  position: relative;
  overflow: hidden;
}
.guide-hero::before {
  content: '';
  position: absolute;
  bottom: -1px; left: 0; right: 0;
  height: 40px;
  background: var(--bg);
  clip-path: ellipse(55% 100% at 50% 100%);
}
.hero-route {
  display: flex; align-items: center; gap: 10px;
  font-size: 13px; opacity: 0.85; margin-bottom: 12px; flex-wrap: wrap;
}
.hero-btn {
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.25);
  padding: 4px 14px; border-radius: 980px; cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
  font-size: 13px;
}
.hero-btn:hover { background: rgba(255,255,255,0.25); }
.hero-route-sep { opacity: 0.4; }
.hero-arrow { font-size: 16px; }
.hero-title { font-size: 30px; font-weight: 800; letter-spacing: -0.5px; margin-bottom: 10px; }
.hero-subtitle-inline { font-size: 16px; font-weight: 500; opacity: 0.85; margin-left: 10px; }
.hero-desc { font-size: 13px; opacity: 0.8; max-width: 600px; margin-bottom: 20px; line-height: 1.6; }
.hero-weather {
  display: flex; align-items: center; gap: 10px;
  background: rgba(255,255,255,0.12); backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.18); border-radius: var(--radius);
  padding: 10px 16px; margin-bottom: 16px; max-width: 520px;
  font-size: 13px;
}
.hw-icon { font-size: 22px; }
.hw-text { font-weight: 600; }
.hw-extra { opacity: 0.75; }
.hw-source { margin-left: auto; font-size: 11px; opacity: 0.5; }
.hero-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; max-width: 640px; }
.stat-card {
  background: rgba(255,255,255,0.12);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.18);
  border-radius: var(--radius);
  padding: 14px 12px; text-align: center;
  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
}
.stat-card.stat-main { background: rgba(255,255,255,0.22); }
.stat-card.stat-link { cursor: pointer; }
.stat-card.stat-link:hover { background: rgba(255,255,255,0.22); transform: translateY(-2px); }
.stat-num { display: block; font-size: 20px; font-weight: 800; }
.stat-label { font-size: 11px; opacity: 0.75; margin-top: 2px; }

.guide-content { padding-top: 24px; }

/* ===== Weather forecast cards ===== */
.weather-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 16px; }
.wf-card {
  background: var(--card-bg); border-radius: var(--radius-lg); padding: 16px 12px; text-align: center;
  box-shadow: var(--shadow-sm); transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1); border: 1px solid var(--border-light);
}
.wf-card:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
.wf-date { font-size: 12px; color: var(--text-muted); margin-bottom: 6px; }
.wf-icon { font-size: 28px; margin: 6px 0; }
.wf-range { font-size: 12px; color: var(--text-secondary); }
.wf-night { color: var(--text-muted); }
.wf-temp { margin-top: 8px; font-size: 18px; font-weight: 700; }
.wt-high { color: #ff6b35; margin-right: 8px; }
.wt-low { color: var(--primary); }
.wf-wind { font-size: 11px; color: var(--text-muted); margin-top: 4px; }

/* ===== Quick entry ===== */
.quick-entry-section {
  background: var(--card-bg);
  border-radius: var(--radius-lg);
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: var(--shadow);
  border: 1px solid var(--border-light);
}
.quick-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 10px;
  margin-top: 14px;
}
.qe-card {
  display: flex; align-items: center; gap: 12px;
  padding: 14px; border-radius: var(--radius);
  text-decoration: none; color: var(--text-primary);
  border: 1.5px solid var(--border);
  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
  background: var(--card-bg);
}
.qe-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
.qe-train:hover { border-color: var(--primary); background: rgba(41,151,255,0.04); }
.qe-hotel:hover { border-color: #8b5cf6; background: rgba(139,92,246,0.04); }
.qe-meituan:hover { border-color: var(--accent); background: rgba(255,159,10,0.04); }
.qe-food:hover { border-color: #ec4899; background: rgba(236,72,153,0.04); }
.qe-map:hover { border-color: var(--success); background: rgba(52,199,89,0.04); }
.qe-weather:hover { border-color: var(--info); background: rgba(90,200,250,0.04); }
.qe-icon { font-size: 28px; }
.qe-body { flex: 1; min-width: 0; }
.qe-body strong { display: block; font-size: 14px; }
.qe-body em { display: block; font-style: normal; font-size: 11px; color: var(--text-muted); margin-top: 2px; }
.qe-arrow { font-size: 18px; opacity: 0.2; transition: all 0.3s; }
.qe-card:hover .qe-arrow { opacity: 0.7; transform: translateX(3px); }

/* ===== Section ===== */
.g-section {
  background: var(--card-bg);
  border-radius: var(--radius-lg);
  padding: 24px;
  margin-bottom: 18px;
  box-shadow: var(--shadow);
  border: 1px solid var(--border-light);
}
.g-title {
  font-size: 20px; font-weight: 700; margin-bottom: 6px;
  display: flex; align-items: center; gap: 8px;
  letter-spacing: -0.02em;
}
.g-icon { font-size: 22px; }
.g-desc { font-size: 13px; color: var(--text-secondary); margin-bottom: 16px; line-height: 1.6; }
.g-desc strong { color: var(--primary); }

/* ===== Train ===== */
.ref-price-box { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 14px; background: rgba(255,159,10,0.08); border: 1px solid rgba(255,159,10,0.2); border-radius: var(--radius); margin: 10px 0; font-size: 13px; }
.ref-price-title { font-weight: 600; color: #92400e; }
.ref-price-item { padding: 2px 8px; background: var(--card-bg); border-radius: 6px; color: var(--primary); font-weight: 500; border: 1px solid var(--border); }
.ref-price-note { color: var(--text-muted); font-size: 11px; margin-left: auto; }
.train-query-bar { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
.train-query-btn {
  padding: 10px 24px; background: var(--primary); color: #fff;
  border: none; border-radius: 980px; font-size: 14px; font-weight: 600; cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1); flex-shrink: 0;
}
.train-query-btn:hover { background: var(--primary-dark); transform: scale(1.02); }
.train-query-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
.train-query-msg { font-size: 13px; color: var(--text-secondary); }
.train-result { margin-top: 12px; }
.train-result-header { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: var(--text-secondary); margin-bottom: 8px; gap: 8px; }
.train-source-tag { font-size: 11px; color: #6366f1; background: rgba(99,102,241,0.08); padding: 2px 8px; border-radius: 980px; font-weight: 500; }
.train-table-wrap { overflow-x: auto; border-radius: var(--radius); border: 1px solid var(--border); }
.train-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.train-table th { background: var(--bg); padding: 10px 12px; text-align: left; font-weight: 600; color: var(--text-secondary); border-bottom: 1px solid var(--border); font-size: 12px; }
.train-table td { padding: 10px 12px; border-bottom: 1px solid var(--border-light); }
.train-table tr:hover { background: rgba(41,151,255,0.03); }
.train-table tr.train-rec { background: rgba(41,151,255,0.04); }
.train-table tr.train-rec:hover { background: rgba(41,151,255,0.07); }
.td-no { font-weight: 700; color: var(--primary); font-family: 'SF Mono', Consolas, monospace; }
.td-time { font-weight: 600; font-size: 15px; }
.td-dur { color: #6366f1; font-weight: 500; }
.td-price { display: flex; gap: 4px; flex-wrap: wrap; }
.price-tag { display: inline-block; padding: 2px 8px; background: rgba(52,199,89,0.08); color: #166534; border-radius: 980px; font-size: 11px; font-weight: 600; white-space: nowrap; }
.price-tag.price-highlight { background: var(--primary); color: #fff; }
.price-na { color: var(--text-muted); font-size: 12px; }
.train-type-badge { display: inline-block; padding: 2px 8px; border-radius: 980px; font-size: 11px; font-weight: 600; }
.tt-高铁 { background: rgba(41,151,255,0.1); color: var(--primary); }
.tt-动车 { background: rgba(236,72,153,0.08); color: #9d174d; }
.tt-城际 { background: rgba(41,151,255,0.08); color: var(--primary); }
.tt-直达 { background: rgba(52,199,89,0.08); color: #166534; }
.tt-特快 { background: rgba(139,92,246,0.08); color: #86198f; }
.tt-快速 { background: var(--bg); color: var(--text-secondary); }
.tt-普速 { background: var(--bg); color: var(--text-secondary); }
.td-link { color: var(--primary); text-decoration: none; font-weight: 600; font-size: 12px; }
.td-link:hover { opacity: 0.8; }
.can-buy { color: var(--success); font-weight: 600; font-size: 12px; }
.cannot-buy { color: var(--accent); font-size: 12px; }
.train-fallback { text-align: center; padding: 16px; color: var(--text-secondary); }
.train-fallback a { display: inline-block; margin-top: 8px; }
.g-note {
  background: rgba(255,159,10,0.06);
  border-left: 3px solid var(--accent);
  padding: 12px 16px;
  border-radius: 0 var(--radius) var(--radius) 0;
  font-size: 13px; color: var(--text-secondary);
  margin-top: 14px; line-height: 1.6;
}
.g-note strong { color: var(--text-primary); }

/* ===== Transport options ===== */
.transport-options { display: flex; flex-direction: column; gap: 10px; }
.t-opt {
  background: var(--bg);
  border-radius: var(--radius);
  padding: 16px;
  border-left: 3px solid var(--border);
  transition: all 0.3s;
}
.t-opt:hover { box-shadow: var(--shadow-sm); }
.t-opt.t-opt-rec { border-left-color: var(--primary); background: rgba(41,151,255,0.04); }
.to-header { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 8px; }
.to-badge { font-size: 10px; font-weight: 700; padding: 2px 10px; border-radius: 980px; }
.to-badge.rec { background: var(--primary); color: white; }
.to-badge.save { background: var(--success); color: white; }
.to-badge.cheap { background: var(--accent); color: white; }
.to-type { font-size: 15px; font-weight: 700; flex: 1; }
.to-price { font-size: 18px; font-weight: 800; color: var(--danger); }
.to-detail { display: flex; flex-wrap: wrap; gap: 16px; font-size: 12px; color: var(--text-secondary); margin-bottom: 10px; }

/* ===== Buttons ===== */
.btn-real {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 7px 16px; background: var(--primary); color: white;
  border: none; border-radius: 980px; font-size: 13px; font-weight: 600;
  cursor: pointer; text-decoration: none;
  transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
}
.btn-real:hover { background: var(--primary-dark); transform: scale(1.02); }
.btn-real.btn-sm { padding: 5px 12px; font-size: 12px; }
.btn-outline-real {
  background: var(--card-bg); color: var(--text-secondary);
  border: 1.5px solid var(--border);
}
.btn-outline-real:hover { border-color: var(--primary); color: var(--primary); background: rgba(41,151,255,0.04); }

/* ===== Hotel ===== */
.hotel-type-switch { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
.hts-label { font-size: 13px; font-weight: 600; color: var(--text-secondary); }
.hts-btn {
  padding: 6px 14px; border-radius: 980px; font-size: 12px; font-weight: 500;
  background: var(--bg); color: var(--text-secondary); text-decoration: none; border: 1px solid var(--border);
  transition: all 0.3s;
}
.hts-btn:hover { background: rgba(0,0,0,0.04); color: var(--text-primary); text-decoration: none; }
.hts-btn.hts-active { background: var(--primary); color: white; border-color: var(--primary); }

.hotel-recommend-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 14px; }
.hr-item {
  display: flex; align-items: center; gap: 12px;
  padding: 16px; background: var(--bg); border-radius: var(--radius);
  border: 1px solid var(--border-light); transition: all 0.3s;
}
.hr-item:hover { border-color: rgba(41,151,255,0.3); box-shadow: var(--shadow-sm); }
.hr-item:first-child { background: rgba(255,159,10,0.04); border-color: rgba(255,159,10,0.2); }
.hr-rank {
  width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 800; flex-shrink: 0;
  background: var(--text-muted); color: white;
}
.hr-item:first-child .hr-rank { background: var(--primary); color: white; }
.hr-info { flex: 1; min-width: 0; }
.hr-name { display: flex; align-items: center; gap: 6px; margin-bottom: 2px; }
.hr-name-link { font-size: 14px; font-weight: 700; color: var(--primary); text-decoration: none; }
.hr-name-link:hover { opacity: 0.8; }
.hr-tag { font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 980px; background: var(--primary); color: white; }
.hr-loc { font-size: 12px; color: var(--text-secondary); }
.hr-reason { font-size: 12px; color: var(--success); font-weight: 500; margin-top: 2px; }
.hr-price { text-align: right; flex-shrink: 0; margin-right: 4px; }
.hr-price-num { font-size: 18px; font-weight: 800; color: var(--text-primary); }
.hr-price-unit { font-size: 11px; color: var(--text-muted); }
.hr-btn {
  padding: 6px 14px; border-radius: 980px; font-size: 12px; font-weight: 600;
  background: var(--primary); color: white; text-decoration: none; flex-shrink: 0;
  transition: all 0.3s; white-space: nowrap;
}
.hr-btn:hover { background: var(--primary-dark); text-decoration: none; }
.hr-btns { display: flex; gap: 8px; flex-shrink: 0; align-items: center; }
.hr-btn-ctrip { background: #e07020; }
.hr-btn-ctrip:hover { background: #c05a10; }
.hr-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex-shrink: 0; }
.hr-detail { font-size: 12px; color: var(--text-secondary); margin-top: 2px; display: flex; flex-direction: column; gap: 1px; }
.hr-addr, .hr-tel, .hr-rating { line-height: 1.4; }
.hotel-more-btns { display: flex; gap: 10px; flex-wrap: wrap; }

/* ===== Food ===== */
.food-list { display: flex; flex-direction: column; gap: 6px; }
.food-row {
  display: flex; align-items: center; gap: 12px;
  padding: 12px 14px;
  background: rgba(255,159,10,0.04);
  border-radius: var(--radius);
  border: 1px solid rgba(255,159,10,0.08);
  transition: all 0.3s;
}
.food-row:hover { box-shadow: var(--shadow-sm); }
.food-emoji { font-size: 26px; flex-shrink: 0; }
.food-info { flex: 1; min-width: 0; }
.food-nr { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.food-n { font-size: 14px; font-weight: 700; color: var(--text-primary); }
.food-p { font-size: 16px; font-weight: 800; color: var(--primary); flex-shrink: 0; }
.food-p small { font-size: 10px; font-weight: 400; color: var(--text-muted); }
.food-w { font-size: 11px; color: var(--text-secondary); margin-top: 2px; }
.food-btns { flex-shrink: 0; }
.mini-btn {
  display: inline-block; padding: 5px 12px;
  background: var(--card-bg); border: 1px solid var(--border);
  color: var(--text-secondary); border-radius: 980px;
  font-size: 11px; font-weight: 600; text-decoration: none;
  transition: all 0.3s;
}
.mini-btn:hover { background: var(--primary); color: white; border-color: var(--primary); }
.food-streets { margin-top: 14px; font-size: 12px; color: var(--text-secondary); }
.fs-label { font-weight: 600; color: var(--text-primary); }
.fs-list { margin-left: 6px; }
.fs-tag {
  display: inline-block; padding: 4px 12px;
  background: rgba(52,199,89,0.08); color: #065f46;
  border-radius: 980px; font-size: 11px; margin: 3px;
  text-decoration: none; border: 1px solid rgba(52,199,89,0.15);
  transition: all 0.3s;
}
.fs-tag:hover { background: var(--success); color: white; border-color: var(--success); }
.food-big-btns { display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
.food-section { margin-bottom: 18px; }
.food-section-title {
  font-size: 15px; font-weight: 700; margin-bottom: 8px; padding-bottom: 6px;
  border-bottom: 2px solid var(--accent); color: #92400e;
}
.food-section-title.local-title { border-color: #8b5cf6; color: #6d28d9; }
.food-section-title.hidden-title { border-color: var(--success); color: #047857; }
.food-row-local { background: rgba(139,92,246,0.04); border-color: rgba(139,92,246,0.1); }
.food-row-hidden { background: rgba(52,199,89,0.04); border-color: rgba(52,199,89,0.1); }
.mini-local { border-color: rgba(139,92,246,0.3); color: #7c3aed; }
.mini-local:hover { background: #8b5cf6; color: white; border-color: #8b5cf6; }
.mini-hidden { border-color: rgba(52,199,89,0.3); color: #047857; }
.mini-hidden:hover { background: var(--success); color: white; border-color: var(--success); }

/* ===== Transport Handbook ===== */
.th-subtitle {
  font-size: 15px; font-weight: 700; margin-bottom: 12px;
  padding-bottom: 6px; border-bottom: 2px solid var(--border); color: var(--text-primary);
}
.th-metro, .th-taxi, .th-distance { margin-bottom: 20px; }
.th-metro:last-child, .th-taxi:last-child, .th-distance:last-child { margin-bottom: 0; }

.metro-lines { display: flex; flex-direction: column; gap: 10px; }
.ml-card {
  background: rgba(41,151,255,0.04); border-radius: var(--radius); padding: 14px;
  border-left: 3px solid var(--info);
}
.ml-header { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.ml-badge {
  padding: 3px 10px; border-radius: 980px; font-size: 12px; font-weight: 800; color: white;
}
.ml-badge-0 { background: var(--info); }
.ml-badge-1 { background: #8b5cf6; }
.ml-badge-2 { background: var(--success); }
.ml-route { font-size: 13px; color: var(--text-secondary); }
.ml-stations { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
.ml-station {
  padding: 3px 10px; background: var(--card-bg); border-radius: 980px; font-size: 12px; color: var(--text-primary);
  border: 1px solid var(--border);
}
.ml-station strong { color: var(--primary); font-weight: 700; }
.ml-note { font-size: 11px; color: var(--text-secondary); font-weight: 500; }
.th-fares {
  margin-top: 10px; padding: 10px 14px; background: rgba(255,159,10,0.06);
  border-radius: var(--radius); font-size: 13px; color: var(--text-secondary); font-weight: 500;
}

.taxi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.tx-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 16px; background: rgba(255,159,10,0.04); border-radius: var(--radius);
  border: 1px solid rgba(255,159,10,0.08);
}
.tx-label { font-size: 13px; color: var(--text-secondary); }
.tx-val { font-size: 14px; font-weight: 700; color: var(--text-primary); }

.dist-table-wrap { overflow-x: auto; border-radius: var(--radius); border: 1px solid var(--border); }
.dist-table { width: 100%; border-collapse: collapse; font-size: 12px; }
.dist-table th {
  background: var(--text-primary); color: white; padding: 10px 8px;
  font-weight: 600; white-space: nowrap; text-align: center;
}
.dist-table td { padding: 10px 8px; border-bottom: 1px solid var(--border-light); text-align: center; }
.dist-table tr:hover td { background: rgba(41,151,255,0.03); }
.dist-route { font-weight: 600; color: var(--text-primary); white-space: nowrap; text-align: left; }
.dist-cost { font-weight: 700; color: var(--text-primary); }
.dist-note { font-size: 11px; color: var(--text-muted); text-align: left; }
.th-note { font-size: 12px; color: var(--text-secondary); margin-top: 10px; }
.th-map-btns { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }

/* ===== Backup ===== */
.backup-section {
  margin-top: 18px; padding: 14px;
  background: var(--bg); border-radius: var(--radius);
  border: 1px dashed var(--border);
}
.backup-title { font-size: 14px; font-weight: 700; margin-bottom: 10px; color: var(--text-secondary); }
.backup-list { display: flex; flex-direction: column; gap: 6px; }
.backup-item {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 10px; background: var(--card-bg); border-radius: var(--radius-sm); font-size: 12px; flex-wrap: wrap;
}
.backup-name { font-weight: 600; min-width: 140px; }
.backup-price { color: var(--text-primary); font-weight: 700; min-width: 80px; }
.backup-tips { flex: 1; color: var(--text-muted); min-width: 120px; }
.backup-note { font-size: 11px; color: var(--text-muted); margin-top: 8px; }
.backup-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.backup-tag {
  display: inline-block; padding: 5px 12px;
  background: rgba(52,199,89,0.08); color: #065f46;
  border-radius: 980px; font-size: 12px; text-decoration: none;
  border: 1px solid rgba(52,199,89,0.15); transition: all 0.3s;
}
.backup-tag:hover { background: var(--success); color: white; border-color: var(--success); }

/* ===== Day schedule ===== */
.day-block {
  border-radius: var(--radius-lg); overflow: hidden;
  margin-bottom: 14px; border: 1px solid var(--border); background: var(--card-bg);
}
.day-header {
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%);
  color: white; padding: 14px 18px;
  display: flex; align-items: center; gap: 14px;
}
.day-num { font-size: 22px; font-weight: 800; opacity: 0.9; }
.day-info { flex: 1; }
.day-theme { font-size: 15px; font-weight: 600; }
.day-date { font-size: 11px; opacity: 0.7; margin-top: 2px; }
.day-cost { text-align: right; }
.dc-num { font-size: 18px; font-weight: 700; }
.dc-label { font-size: 10px; opacity: 0.8; }

.schedule { padding: 14px 18px; }
.s-item { display: flex; gap: 10px; padding: 10px 0; position: relative; }
.s-item:not(:last-child)::after {
  content: ''; position: absolute;
  left: 36px; top: 38px; bottom: -4px;
  width: 2px; background: var(--border);
}
.s-time {
  font-size: 11px; font-weight: 600; color: var(--primary);
  min-width: 65px; padding-top: 4px;
  font-family: 'SF Mono', Consolas, monospace;
}
.s-dot {
  width: 10px; height: 10px; border-radius: 50%;
  background: var(--info); margin-top: 6px; flex-shrink: 0;
  z-index: 1; box-shadow: 0 0 0 3px rgba(90,200,250,0.15);
}
.s-dot.dot-transport { background: #8b5cf6; box-shadow: 0 0 0 3px rgba(139,92,246,0.1); }
.s-dot.dot-attraction { background: var(--success); box-shadow: 0 0 0 3px rgba(52,199,89,0.1); }
.s-dot.dot-food { background: #ec4899; box-shadow: 0 0 0 3px rgba(236,72,153,0.1); }
.s-dot.dot-checkin { background: var(--primary); box-shadow: 0 0 0 3px rgba(41,151,255,0.1); }
.s-dot.dot-leisure { background: var(--accent); box-shadow: 0 0 0 3px rgba(255,159,10,0.1); }
.s-content { flex: 1; min-width: 0; }
.s-title-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.s-name { font-size: 14px; font-weight: 500; flex: 1; }
.s-cost {
  font-size: 12px; font-weight: 700; color: var(--text-primary);
  padding: 1px 8px; background: rgba(255,159,10,0.08); border-radius: 980px;
}
.s-cost.free-cost { background: rgba(52,199,89,0.08); color: var(--success); }
.s-desc { font-size: 12px; color: var(--text-secondary); margin-top: 4px; line-height: 1.6; }
.s-links { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
.s-link {
  display: inline-block; padding: 5px 12px;
  border-radius: 980px; font-size: 11px; font-weight: 600;
  text-decoration: none; transition: all 0.3s;
}
.s-link-primary { background: var(--primary); color: white; }
.s-link-primary:hover { background: var(--primary-dark); }
.s-link-normal {
  background: var(--bg); color: var(--text-secondary);
  border: 1px solid var(--border);
}
.s-link-normal:hover { border-color: var(--primary); color: var(--primary); }

/* ===== Transport compare ===== */
.transport-compare { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.tc-card {
  background: var(--bg); border-radius: var(--radius); padding: 16px;
  text-align: center; border-top: 3px solid var(--border);
  transition: all 0.3s;
}
.tc-card:hover { box-shadow: var(--shadow-sm); }
.tc-metro { border-top-color: var(--info); }
.tc-taxi { border-top-color: var(--accent); }
.tc-walk { border-top-color: var(--success); }
.tc-icon { font-size: 32px; margin-bottom: 6px; }
.tc-title { font-size: 14px; font-weight: 700; }
.tc-cost { font-size: 18px; font-weight: 800; color: var(--text-primary); margin: 4px 0; }
.tc-time { font-size: 12px; color: var(--text-secondary); margin-bottom: 8px; }
.tc-pros { font-size: 11px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 10px; text-align: left; }

/* ===== Budget ===== */
.budget-box { background: var(--bg); border-radius: var(--radius-lg); padding: 20px; }
.b-bar-group { margin-bottom: 14px; }
.b-label-row { display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 5px; }
.b-name { font-weight: 500; }
.b-val { font-weight: 700; }
.b-bar { height: 22px; background: var(--border); border-radius: 980px; overflow: hidden; }
.b-fill {
  height: 100%; border-radius: 980px;
  display: flex; align-items: center; justify-content: flex-end;
  padding-right: 8px; font-size: 10px; color: white; font-weight: 600;
}
.b-desc { font-size: 11px; color: var(--text-muted); margin-top: 3px; }
.b-total {
  display: flex; justify-content: space-between; align-items: center;
  margin-top: 18px; padding-top: 18px; border-top: 1px solid var(--border);
}
.b-total-label { font-size: 14px; font-weight: 600; }
.b-total-sub { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
.b-total-val { font-size: 28px; font-weight: 800; color: var(--primary); }
.b-result {
  margin-top: 12px; padding: 12px; border-radius: var(--radius);
  display: flex; gap: 10px; align-items: flex-start; font-size: 13px;
}
.b-good { background: rgba(52,199,89,0.08); color: #065f46; }
.b-bad { background: rgba(255,59,48,0.08); color: #991b1b; }
.b-res-icon { font-size: 16px; flex-shrink: 0; }

/* ===== AI Assistant ===== */
.ai-section { border: 2px solid #8b5cf6; }
.ai-chat { background: rgba(139,92,246,0.04); border-radius: var(--radius); padding: 14px; }
.ai-msgs { max-height: 400px; overflow-y: auto; }
.ai-msg { display: flex; gap: 8px; margin-bottom: 10px; animation: fadeIn 0.3s; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.ai-ava { font-size: 24px; flex-shrink: 0; }
.ai-bubble {
  background: var(--card-bg); padding: 10px 14px;
  border-radius: var(--radius-lg); font-size: 13px; line-height: 1.6;
  max-width: 85%; box-shadow: var(--shadow-sm);
}
.ai-msg.ai-user { flex-direction: row-reverse; }
.user-bubble { background: #8b5cf6; color: white; }
.ai-link {
  display: inline-block; padding: 5px 12px;
  background: #8b5cf6; color: white !important;
  text-decoration: none; border-radius: 980px;
  font-size: 12px; font-weight: 600; margin: 4px 4px 0 0;
}
.ai-link:hover { background: #7c3aed; }
.ai-quick-qs { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 12px 32px; }
.ai-q-btn {
  padding: 6px 12px; background: var(--card-bg);
  border: 1px solid rgba(139,92,246,0.2); border-radius: 980px;
  font-size: 12px; color: #6d28d9; cursor: pointer; transition: all 0.3s;
}
.ai-q-btn:hover { background: rgba(139,92,246,0.08); }
.ai-input-row { display: flex; gap: 8px; margin-top: 12px; }
.ai-input {
  flex: 1; padding: 10px 14px;
  border: 1.5px solid rgba(139,92,246,0.2); border-radius: var(--radius);
  font-size: 13px; outline: none; transition: all 0.3s;
}
.ai-input:focus { border-color: #8b5cf6; box-shadow: 0 0 0 4px rgba(139,92,246,0.1); }
.ai-send {
  padding: 10px 20px; background: #8b5cf6; color: white;
  border: none; border-radius: var(--radius); font-size: 13px;
  font-weight: 600; cursor: pointer; transition: all 0.3s;
}
.ai-send:hover { background: #7c3aed; }

/* ===== Tips ===== */
.tips-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; }
.tip-card { padding: 12px; border-radius: var(--radius); display: flex; gap: 10px; border-left: 3px solid; }
.tip-high { background: rgba(255,59,48,0.04); border-left-color: var(--danger); }
.tip-medium { background: rgba(255,159,10,0.04); border-left-color: var(--accent); }
.tip-low { background: rgba(41,151,255,0.04); border-left-color: var(--primary); }
.tip-tag { font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 980px; height: fit-content; flex-shrink: 0; }
.tip-high .tip-tag { background: rgba(255,59,48,0.1); color: var(--danger); }
.tip-medium .tip-tag { background: rgba(255,159,10,0.1); color: #92400e; }
.tip-low .tip-tag { background: rgba(41,151,255,0.1); color: var(--primary); }
.tip-body strong { display: block; font-size: 13px; margin-bottom: 2px; }
.tip-body p { font-size: 12px; color: var(--text-secondary); line-height: 1.5; margin: 0; }

/* ===== All platforms ===== */
.all-platforms { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; }
.ap-item {
  display: flex; flex-direction: column; align-items: center;
  padding: 16px 10px; background: var(--bg); border-radius: var(--radius);
  text-decoration: none; color: var(--text-primary);
  border: 1.5px solid var(--border); transition: all 0.3s;
}
.ap-item:hover { border-color: var(--primary); background: rgba(41,151,255,0.04); transform: translateY(-2px); }
.ap-ic { font-size: 28px; margin-bottom: 4px; }
.ap-n { font-size: 13px; font-weight: 700; }
.ap-d { font-size: 10px; color: var(--text-muted); margin-top: 2px; }

/* ===== Action bar ===== */
.action-bar { display: flex; gap: 10px; justify-content: center; margin-top: 24px; flex-wrap: wrap; }
.btn {
  padding: 10px 22px; border-radius: 980px; font-size: 14px; font-weight: 600;
  cursor: pointer; border: none; transition: all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
}
.btn-primary { background: var(--primary); color: white; }
.btn-primary:hover:not(:disabled) { background: var(--primary-dark); transform: scale(1.02); }
.btn-primary:disabled { background: var(--text-muted); cursor: not-allowed; }
.btn-outline { background: var(--card-bg); color: var(--text-secondary); border: 1.5px solid var(--border); }
.btn-outline:hover { border-color: var(--primary); color: var(--primary); }

/* ===== Empty ===== */
.empty-state { text-align: center; padding: 100px 20px; }
.empty-icon { font-size: 64px; margin-bottom: 16px; }
.empty-state h2 { font-size: 22px; margin-bottom: 8px; color: var(--text-primary); }
.ep-text { color: var(--text-secondary); margin-bottom: 20px; }

/* ===== Attractions DB ===== */
.attr-db-section .db-subtitle,
.food-db-section .db-subtitle {
  font-size: 15px; font-weight: 700; margin: 18px 0 10px;
  padding-left: 10px; border-left: 3px solid var(--primary); color: var(--text-primary);
}
.attr-db-section .db-subtitle:first-of-type,
.food-db-section .db-subtitle:first-of-type { margin-top: 0; }

.attr-db-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px; }

.attr-db-card {
  display: block; background: var(--bg);
  border: 1.5px solid var(--border); border-radius: var(--radius);
  padding: 14px; text-decoration: none; color: var(--text-primary);
  transition: all 0.3s; cursor: pointer;
}
.attr-db-card:hover { border-color: var(--primary); background: rgba(41,151,255,0.04); transform: translateY(-1px); box-shadow: var(--shadow-sm); }
.attr-db-card.attr-db-selected { border-color: var(--success); background: rgba(52,199,89,0.04); }
.attr-db-card.attr-db-selected:hover { border-color: var(--success); background: rgba(52,199,89,0.07); }

.attr-db-name { font-size: 15px; font-weight: 700; margin-bottom: 6px; }
.attr-db-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
.attr-db-tag { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 980px; white-space: nowrap; }
.attr-db-tag.tag-free { background: rgba(52,199,89,0.08); color: #166534; }
.attr-db-tag.tag-paid { background: rgba(255,159,10,0.08); color: #92400e; }
.attr-db-tag.tag-fullprice { background: var(--bg); color: var(--text-secondary); font-weight: 500; }
.attr-db-tag.tag-selected { background: var(--success); color: white; }
.attr-db-tag.tag-book { background: rgba(255,159,10,0.08); color: #92400e; border: 1px solid rgba(255,159,10,0.2); }
.attr-db-tip { font-size: 12px; color: var(--text-secondary); line-height: 1.5; }
.attr-db-desc { color: var(--text-muted); font-style: italic; }

/* ===== Food DB ===== */
.food-db-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; }
.food-db-card {
  background: var(--card-bg); border: 1.5px solid var(--border); border-radius: var(--radius);
  padding: 14px; transition: all 0.3s;
}
.food-db-card:hover { border-color: #ec4899; box-shadow: var(--shadow-sm); }
.food-db-card-local { border-left: 3px solid #8b5cf6; }
.food-db-card-hidden { border-left: 3px solid var(--accent); }
.food-db-header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.food-db-emoji { font-size: 22px; }
.food-db-name { font-size: 15px; font-weight: 700; flex: 1; }
.food-db-price { font-size: 14px; font-weight: 700; color: var(--text-primary); white-space: nowrap; }
.food-db-where { font-size: 12px; color: var(--text-secondary); margin-bottom: 4px; }
.food-db-why { font-size: 12px; color: var(--primary); margin-bottom: 4px; line-height: 1.5; }
.food-db-must { font-size: 12px; color: var(--success); margin-bottom: 4px; line-height: 1.5; }
.food-db-avoid {
  font-size: 12px; color: var(--danger); background: rgba(255,59,48,0.06);
  padding: 4px 8px; border-radius: var(--radius-sm); margin-bottom: 8px; line-height: 1.4;
}
.food-db-tags-row { margin-top: 6px; }
.food-db-level { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 980px; }
.food-db-level-must { background: rgba(255,59,48,0.06); color: var(--danger); }
.food-db-level-local { background: rgba(139,92,246,0.06); color: #7c3aed; }
.food-db-level-hidden { background: rgba(255,159,10,0.06); color: #d97706; }

/* ===== Expand/collapse ===== */
.db-expand-row { text-align: center; margin-top: 16px; }
.db-expand-btn {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 20px; background: rgba(41,151,255,0.06);
  color: var(--primary); border: 1.5px solid rgba(41,151,255,0.15);
  border-radius: 980px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.3s;
}
.db-expand-btn:hover { background: var(--primary); color: white; border-color: var(--primary); }
.db-expand-btn.db-collapse-btn { background: var(--bg); color: var(--text-secondary); border-color: var(--border); }
.db-expand-btn.db-collapse-btn:hover { background: var(--text-secondary); color: white; border-color: var(--text-secondary); }

/* ===== Blogger ===== */
.blogger-detail { margin-top: 6px; cursor: pointer; font-size: 12px; color: var(--primary); font-weight: 500; }
.blogger-toggle { padding: 2px 8px; border-radius: 980px; background: rgba(41,151,255,0.06); display: inline-block; }
.blogger-info {
  margin-top: 8px; padding: 10px; border-radius: var(--radius);
  background: rgba(255,255,255,0.5); backdrop-filter: blur(10px);
  border: 1px solid var(--border); font-size: 13px; line-height: 1.7;
}
.blogger-row { padding: 4px 0; border-bottom: 1px dashed var(--border-light); }
.blogger-row:last-child { border-bottom: none; }
.blogger-row.warn { color: var(--danger); background: rgba(255,59,48,0.04); padding: 6px 8px; border-radius: var(--radius-sm); margin-top: 4px; border: none; }
.blogger-label { font-weight: 600; margin-right: 6px; white-space: nowrap; }

/* ===== Responsive ===== */
@media (max-width: 700px) {
  .taxi-grid { grid-template-columns: 1fr; }
  .dist-table { font-size: 11px; }
  .dist-table th, .dist-table td { padding: 8px 4px; }
  .ml-stations { gap: 4px; }
  .weather-grid { grid-template-columns: repeat(2, 1fr); }
  .hero-weather { flex-wrap: wrap; font-size: 12px; }
  .hw-source { margin-left: 0; width: 100%; margin-top: 4px; }
  .guide-hero { padding: 48px 0 36px; }
  .hero-title { font-size: 22px; }
  .hero-subtitle-inline { font-size: 13px; display: block; margin-left: 0; margin-top: 4px; }
  .hero-stats { grid-template-columns: repeat(2, 1fr); }
  .g-section, .quick-entry-section { padding: 18px; }
  .quick-grid { grid-template-columns: 1fr; }
  .hr-item { flex-direction: column; align-items: flex-start; gap: 8px; padding: 12px; }
  .hr-btn { align-self: flex-end; }
  .transport-compare { grid-template-columns: 1fr; }
  .day-header { flex-wrap: wrap; gap: 8px; }
  .day-cost { width: 100%; text-align: left; }
  .s-item:not(:last-child)::after { left: 38px; }
  .s-time { min-width: 55px; font-size: 10px; }
  .all-platforms { grid-template-columns: repeat(3, 1fr); }
  .ai-bubble { max-width: 95%; }
}
</style>
