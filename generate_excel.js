import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 添加UTF-8 BOM
const addBom = (content) => '\uFEFF' + content;

// ESGIOT项目作品集数据
const esgiotProjects = `项目ID,项目名称(英文),项目名称(简体中文),项目名称(繁体中文),类别,客户,年份,精选项目,描述(英文),描述(简体中文),描述(繁体中文)
edp-chai-wan,Communication Infrastructure,通讯基础设施,通訊基礎設施,通讯系统,EDP,2024,是,Deployment of comprehensive communication infrastructure at industrial facility.,柴湾工业设施部署全面通讯基础设施。,柴灣工業設施部署全面通訊基礎設施。
edp-stonecutter,Network System,网络系统,網絡系統,通讯系统,EDP,2024,否,Installation of structured cabling and network switching infrastructure.,昂船洲设施安装结构化布线及网络交换基础设施。,昂船洲設施安裝結構化佈線及網絡交換基礎設施。
wsd-siu-ho-wan,Super WiFi & Solar Power,Super WiFi 及太阳能供电,Super WiFi 及太陽能供電,Super WiFi,Water Supplies Department (WSD),2024,是,Super WiFi network with solar-powered communication systems.,小蠔湾设施部署 Super WiFi 网络及太阳能供电通讯系统。,小蠔灣設施部署 Super WiFi 網絡及太陽能供電通訊系統。
hksos,Emergency Communication System,紧急通讯系统,緊急通訊系統,通讯系统,HKT,2024,是,Installation of HKT SOS emergency communication devices for public safety.,户外地点安装 HKT SOS 紧急通讯装置，保障公众安全。,戶外地點安裝 HKT SOS 緊急通訊裝置，保障公眾安全。
mtr-tung-chung-east,IoT & Communication Tower,IoT 及通讯塔,IoT 及通訊塔,物联网硬件,MTR Corporation,2024,是,Communication tower installation and IoT infrastructure at construction site.,东涌东站建筑工地安装通讯塔及 IoT 基础设施。,東涌東站建築工地安裝通訊塔及 IoT 基礎設施。
cad-radar-station,Communication Equipment,通讯设备,通訊設備,通讯系统,Civil Aviation Department (CAD),2024,否,Installation and maintenance of communication equipment at radar station.,雷达站安装及维护通讯设备，确保航空通讯支援不间断。,雷達站安裝及維護通訊設備，確保航空通訊支援不間斷。
portable-cctv,Portable CCTV Monitoring System,便携式 CCTV 监控系统,便攜式 CCTV 監控系統,CCTV 系统,,2024,否,Portable CCTV monitoring systems for temporary surveillance at construction sites and public events.,建筑工地及公众活动设计及部署便携式 CCTV 监控系统。,建築工地及公眾活動設計及部署便攜式 CCTV 監控系統。
hke-robot,Tunnel Inspection Communication,隧道巡查通讯,隧道巡查通訊,物联网硬件,HK Electric (HKE),2024,否,Communication systems for robotic tunnel inspection vehicles, enabling real-time data transmission in underground environments.,机器人隧道巡查车辆整合通讯系统，在地下环境中实现实时数据传输。,機器人隧道巡查車輛整合通訊系統，在地下環境中實現實時數據傳輸。`;

// 香港地图项目数据
const hongKongMapProjects = `项目ID,项目名称(中文),项目名称(英文),项目类型,X坐标,Y坐标
1,沙头角污水处理厂,Sha Tau Kok Sewage Treatment,水务工程,72,12
2,东铁线古洞站,East Rail Kwu Tung Station,新铁路项目,62,18
3,河套区发展,Loop Development,土木工程,55,22
4,古洞北及粉岭北新发展区,Kwu Tung North Development,土木工程,68,25
5,元朗南新发展区,Yuen Long South Development,土木工程,42,30
6,洪水桥/厦村新发展区,Hung Shui Kiu Development,土木工程,32,35
7,西沙基建优化工程,Sai Sha Infrastructure,土木工程,75,38
8,搬迁沙田污水处理厂往岩洞,Sha Tin Sewage Treatment,水务工程,70,42
9,香港国际机场,HK International Airport,机场建设及管理,25,52
10,小蚝湾滤水厂扩展工程,Siu Ho Wan Water Works,水务工程,38,55
11,港铁东涌西站及隧道,Tung Chung West Station,新铁路项目,32,58
12,西九文化区,West Kowloon Cultural District,建筑物,52,60
13,中九龙干线,Central Kowloon Route,道路和排水工程,60,58
14,基督教联合医院,United Christian Hospital,建筑物,65,60
15,明华大厦,Ming Wah Dai Ha,建筑物,58,65
16,将军澳海水化淡厂,Tseung Kwan O Desalination,水务工程,68,68`;

// 项目统计报告
const projectStatistics = `统计类别,统计项,数量,备注
ESGIOT项目统计,项目总数,8,
,精选项目,4,
,通讯系统,4,
,Super WiFi,1,
,物联网硬件,2,
,CCTV系统,1,
香港地图项目统计,项目总数,16,
,机场建设及管理,1,
,建筑物,3,
,土木工程,5,
,新铁路项目,2,
,道路和排水工程,1,
,服务工程,0,
,通用无障碍设施,0,
,水务工程,4,
项目类别统计,总项目数,24,
客户统计,EDP,2,
,Water Supplies Department (WSD),1,
,HKT,1,
,MTR Corporation,1,
,Civil Aviation Department (CAD),1,
,HK Electric (HKE),1,
年份统计,2024,8,
区域统计,新界东区,2,沙头角污水处理厂、东铁线古洞站
,新界西区,5,古洞北及粉岭北新发展区、元朗南新发展区、洪水桥/厦村新发展区、香港国际机场、小蚝湾滤水厂扩展工程
,九龙区,3,西九文化区、中九龙干线、基督教联合医院
,香港及离岛区,6,河套区发展、西沙基建优化工程、搬迁沙田污水处理厂往岩洞、港铁东涌西站及隧道、明华大厦、将军澳海水化淡厂`;

// 写入文件
const writeFileWithBom = (filename, content) => {
  const filePath = path.join(__dirname, filename);
  fs.writeFileSync(filePath, addBom(content), 'utf8');
  console.log(`✅ 已生成: ${filename}`);
};

writeFileWithBom('ESGIOT_项目作品集_ESGIOT_Projects.csv', esgiotProjects);
writeFileWithBom('香港地图项目_HongKong_Map_Projects.csv', hongKongMapProjects);
writeFileWithBom('项目统计报告_Project_Statistics_Report.csv', projectStatistics);

console.log('\n🎉 所有文件已成功生成！');
console.log('💡 提示：这些文件已使用UTF-8 BOM编码，可以直接在Excel中正确打开。');
