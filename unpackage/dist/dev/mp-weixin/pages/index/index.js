"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {};
function _sfc_render(_ctx, _cache) {
  return {
    a: common_vendor.f(6, (item, index, i0) => {
      return {
        a: `/static/images/home/slider0${index + 1}.jpg`,
        b: item
      };
    }),
    b: common_vendor.f(3, (item, k0, i0) => {
      return {
        a: item
      };
    }),
    c: common_assets._imports_0
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
