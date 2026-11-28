import "../css/visitor-center.css";
import "../css/style.css";
import setHeaderFooter from "./setHeaderFooter.mjs";
import {getParkData, getParkVisitorCenterDetails } from "./parkService.mjs";
import {vcInfoTemplate, vcTitleTemplate, vcDetailsTemplate, vcAmenityTemplate, vcImageTemplate,
    listTemplate, vcAddressListTemplate, vcDirectionsTemplate, vcContactsTemplate } from "./templates.mjs";



function getParam(param) {
    const search = location.search;
    const params = new URLSearchParams(search);
    return params.get(param);
}


async function init() {
    const parkData = await getParkData();
    const id = getParam("id");
    const centerDetails = getParkVisitorCenterDetails(id);
    setHeaderFooter(parkData);

}


init();


 