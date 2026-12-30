import { assetUrl } from './ongyeol'
import { selectedVideos } from './jewelryShorts'

// 확인된 작업만 등록합니다. 교육 결과물과 향후 팀 프로젝트는 완성 후 같은 필드로 추가합니다.
// image는 실제 자료 확인 후 BASE_URL을 반영한 경로로 지정합니다.
export const projects = [
 {id:'jewelry-shorts',href:'#/work/jewelry-shorts',number:'01',title:'Jewelry Short-form Contents',subtitle:'주얼리 숏폼 콘텐츠 제작 · Shooting & Editing',description:'주얼리 숏폼 제작 아르바이트 · 약 20~30초 영상 촬영, 컷 편집, 자막 및 배경음악 삽입',category:'JEWELRY SHORT-FORM',status:`대표 영상 ${selectedVideos.length}편`,year:null,technologies:['Adobe Premiere Pro'],image:`${import.meta.env.BASE_URL}projects/jewelry-shorts/cover.jpg`,imageWidth:1080,imageHeight:608,imageAlt:'다이아세트로하면3배더예뻐의 목걸이와 귀걸이 세트',tone:'film'},
 {
   id: 'humane',
   number: '02',
   title: 'HUMANE',
   category: 'VIDEO EDITING',
   subtitle: '생성형 AI 공익광고 캠페인 · 5인 팀 프로젝트',
   description: '롱폼과 숏폼 영상의 전체 편집을 전담했습니다.',
   technologies: ['Adobe Premiere Pro 2023'],
   tone: 'film',
   image: `${import.meta.env.BASE_URL}projects/humane/cover.jpg`,
   imageWidth: 1600,
   imageHeight: 900,
   imageAlt: '휴마네 백화점 입구 앞에 선 주인공',
   href: '#/work/humane',
 },
 {
   id: 'ongyeol',
   number: '03',
   title: 'ONGYEOL — Brand Film',
   subtitle: '스킨케어 브랜드 소개 영상 · 팀 프로젝트',
   description: '자연에서 찾고, 과학으로 완성하다. 브랜드 필름 편집을 맡고 이미지 제작과 장면 구성 검토에 참여했습니다.',
   category: 'BRAND FILM',
   technologies: [],
   tone: 'film',
   image: assetUrl('cover-mulberry.png'),
   imageWidth: 1536,
   imageHeight: 1024,
   imageAlt: '투명한 받침대 위에 진열된 온결의 연보라색 오디 스킨케어 제품 5종',
   href: '#/work/ongyeol',
 },
 {
   id: 'gunsan-vlog',
   number: '04',
   title: 'Gunsan Travel Vlog',
   subtitle: '군산 1박 2일 브이로그 · Personal Project',
   description: '직접 촬영한 군산 여행 영상을 감성적인 브이로그로 구성한 개인 영상편집 프로젝트',
   category: 'TRAVEL VLOG',
   technologies: ['Adobe Premiere Pro'],
   tone: 'film',
   image: `${import.meta.env.BASE_URL}projects/gunsan-vlog/food-thumbnail.png`,
   imageWidth: 871,
   imageHeight: 477,
   imageAlt: '모둠회 사진 위에 적힌 ‘1박 2일동안 먹기만 한 / 군산 v-log’',
   href: '#/work/gunsan-vlog',
 },
 {
   id: 'a-quiet-place',
   number: '05',
   title: 'A Quiet Place',
   category: 'TRAILER EDITING',
   subtitle: '영화 예고편 편집 · 2분 메인 예고편 및 1분 예고편',
   description: '스토리보드를 바탕으로 장면을 구성하고 Premiere Pro에서 영상과 사운드를 편집했습니다.',
   technologies: ['Adobe Premiere Pro'],
   tone: 'film',
   image: `${import.meta.env.BASE_URL}projects/a-quiet-place/railway.jpg`,
   imageWidth: 1670,
   imageHeight: 941,
   imageAlt: '폐역 옆 기찻길을 따라 걷는 가족',
   href: '#/work/a-quiet-place',
 },
]

export const unlistedProjects = [
 {id:'ai-film',href:'#/work/tree-interview',number:'02',title:'나무의 구직 인터뷰',subtitle:'AI Short Film · Planning & Editing',description:'AI 영상 공모전 제출 완료 · 포트폴리오용 최종 수정본 준비 중',category:'AI SHORT FILM',status:'포트폴리오용 수정 진행 중',year:null,technologies:[],image:null,imageAlt:'나무의 구직 인터뷰 실제 영상 스틸',placeholder:'Film still',tone:'film'},
]
