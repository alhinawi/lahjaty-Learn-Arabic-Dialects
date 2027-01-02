import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import FamousCard from '../components/FamousCard'
import FamousGrid from '../components/FamousGrid'
import * as contentModule from './content'
import NoteSources from '../components/NoteSources'
import { famousContent, getFamous } from './content'
import { isSafeSourceUrl, validateNoteSources } from './noteSources'
import type { FamousPhrase } from './types'
import { validateContent } from './validate'
import { content } from './content'

const phrase = (): FamousPhrase => structuredClone(getFamous('psr', 'famous.maqluba')!)

describe('note source metadata', () => {
  it('keeps the five hundred and forty-eight sourced famous notes, one only where a reason is stated', () => {
    const sourced = Object.entries(famousContent.dialects).flatMap(([d, list]) => list.filter((p) => p.noteSources).map((p) => [d, p.id]))
    expect(sourced).toEqual([
      ['fs', 'famous.ahlan_wa_sahlan'], ['fs', 'famous.madha'], ['fs', 'famous.jiddan'], ['fs', 'famous.la_baas'],
      ['fs', 'famous.bil_taakid'], ['fs', 'famous.shukran_jazilan'], ['fs', 'famous.ila_al_liqaa'],
      ['fs', 'famous.masaa_al_khair'], ['fs', 'famous.sabah_el_kheir'],
      ['cai', 'famous.ya_3am'], ['cai', 'famous.khalas'], ['cai', 'famous.mashi'], ['cai', 'famous.awi'], ['cai', 'famous.delwa2ti'], ['cai', 'famous.aho'], ['cai', 'famous.ya_basha'], ['cai', 'famous.ma3lesh'], ['cai', 'famous.fel_mishmish'], ['cai', 'famous.ya_salam'], ['cai', 'famous.3ala_fekra'],
      ['cai', 'famous.khan_el_khalili'], ['cai', 'famous.cairo_tower'],
      ['cai', 'famous.al_azhar'], ['cai', 'famous.muizz_street'], ['cai', 'famous.cairo_citadel'],
      ['cai', 'famous.pyramids'], ['cai', 'famous.hussein_mosque'], ['cai', 'famous.sultan_hassan'],
      ['cai', 'famous.amr_mosque'],
      ['alx', 'famous.qawi'], ['alx', 'famous.ya_gada3'], ['alx', 'famous.ya_m3allem'], ['alx', 'famous.saba7_el_fol'], ['alx', 'famous.khalas_ba2a'], ['alx', 'famous.balash'], ['alx', 'famous.yalla_3al_ba7r'], ['alx', 'famous.qaitbay'], ['alx', 'famous.bibliotheca'], ['alx', 'famous.kabda_iskandarani'], ['alx', 'famous.raml_tram'],
      ['alx', 'famous.stanley_bridge'], ['alx', 'famous.bahary'], ['alx', 'famous.montaza'], ['alx', 'famous.ras_el_tin'],
      ['alx', 'famous.agami'], ['alx', 'famous.borg_el_arab'],
      ['shq', 'famous.tell_basta'], ['shq', 'famous.ahmed_orabi'], ['shq', 'famous.ashar_ramadan'], ['shq', 'famous.bilbeis'], ['shq', 'famous.san_el_hagar'],
      ['shq', 'famous.minya_el_qamh'], ['shq', 'famous.zagazig'], ['shq', 'famous.faqus'], ['shq', 'famous.kafr_saqr'],
      ['shq', 'famous.abu_kebir'], ['shq', 'famous.abu_hammad'],
      ['dkh', 'famous.gamasa'], ['dkh', 'famous.dar_ibn_luqman'], ['dkh', 'famous.lake_manzala'],
      ['dkh', 'famous.om_kalthoum'], ['dkh', 'famous.mansoura_corniche'], ['dkh', 'famous.mit_ghamr'], ['dkh', 'famous.manazala_city'],
      ['dkh', 'famous.aga'], ['dkh', 'famous.talkha'], ['dkh', 'famous.senbellawein'], ['dkh', 'famous.belqas'],
      ['mnf', 'famous.7abba'], ['mnf', 'famous.el_gheet'], ['mnf', 'famous.bel_hana'], ['mnf', 'famous.qawi'], ['mnf', 'famous.estanna_3alayya'], ['mnf', 'famous.mit_abu_el_kom'], ['mnf', 'famous.sers_el_layan'], ['mnf', 'famous.shebin_el_kom'], ['mnf', 'famous.sadat_city'], ['mnf', 'famous.ashmoun_kilim'],
      ['mnf', 'famous.menouf'], ['mnf', 'famous.quweisna'], ['mnf', 'famous.bagour'], ['mnf', 'famous.tala'], ['mnf', 'famous.birket_el_sab'],
      ['ghr', 'famous.7alawet_el_moled'], ['ghr', 'famous.moulid_el_badawi'], ['ghr', 'famous.el_mahalla'], ['ghr', 'famous.ghazl_el_mahalla_club'],
      ['ghr', 'famous.sammanoud'], ['ghr', 'famous.ahmad_badawi_mosque'], ['ghr', 'famous.kafr_el_zayat'], ['ghr', 'famous.zefta'],
      ['ghr', 'famous.tanta'], ['ghr', 'famous.basyoun'], ['ghr', 'famous.qutur'], ['ghr', 'famous.el_santa'],
      ['bhr', 'famous.el_gheet'], ['bhr', 'famous.wadi_natrun'], ['bhr', 'famous.rosetta_stone'], ['bhr', 'famous.lake_mariout'],
      ['bhr', 'famous.lake_edku'], ['bhr', 'famous.damanhur'], ['bhr', 'famous.rosetta_city'], ['bhr', 'famous.kafr_el_dawwar'],
      ['bhr', 'famous.nubaria'], ['bhr', 'famous.itay_el_barud'], ['bhr', 'famous.abu_homs'], ['bhr', 'famous.dilingat'],
      ['dmt', 'famous.el_warsha'], ['dmt', 'famous.el_mobilia'], ['dmt', 'famous.ras_el_bar'], ['dmt', 'famous.el_meshabbek'],
      ['dmt', 'famous.gibna_domyati'], ['dmt', 'famous.damietta_port'], ['dmt', 'famous.ezbet_el_borg'], ['dmt', 'famous.masjid_al_bahr'],
      ['dmt', 'famous.damietta_furniture_city'], ['dmt', 'famous.kafr_el_bateekh'], ['dmt', 'famous.new_damietta'], ['dmt', 'famous.faraskur'],
      ['dmt', 'famous.kafr_saad'], ['dmt', 'famous.el_zarqa'], ['dmt', 'famous.mit_abu_ghaleb'],
      ['kfs', 'famous.el_balti'], ['kfs', 'famous.el_borollos'], ['kfs', 'famous.el_roz_el_me3ammar'], ['kfs', 'famous.sidi_ibrahim_desouki'],
      ['kfs', 'famous.baltim'], ['kfs', 'famous.fuwa'], ['kfs', 'famous.sakha'], ['kfs', 'famous.desouk'], ['kfs', 'famous.mutubas'],
      ['kfs', 'famous.tell_el_farain'], ['kfs', 'famous.burg_el_burullus'], ['kfs', 'famous.sidi_salem'], ['kfs', 'famous.bila'],
      ['kfs', 'famous.qallin'], ['kfs', 'famous.el_riyad_kfs'],
      ['sai', 'famous.gawi'], ['sai', 'famous.delwak'],
      ['sai', 'famous.3ad'], ['sai', 'famous.keef'], ['sai', 'famous.zein'],
      ['sai', 'famous.el_3omda'],
      ['sai', 'famous.luxor'],
      ['sai', 'famous.aswan'], ['sai', 'famous.dendera'], ['sai', 'famous.qena'], ['sai', 'famous.esna'],
      ['sai', 'famous.armant'], ['sai', 'famous.nag_hammadi'], ['sai', 'famous.edfu'], ['sai', 'famous.asyut'],
      ['sin', 'famous.oyun_musa'], ['sin', 'famous.st_catherine'], ['sin', 'famous.dahab'], ['sin', 'famous.sharm_el_sheikh'],
      ['sin', 'famous.taba'], ['sin', 'famous.ras_mohammed'], ['sin', 'famous.nuweiba'], ['sin', 'famous.el_tor'],
      ['sin', 'famous.ras_sedr'], ['sin', 'famous.wadi_feiran'], ['sin', 'famous.hamam_pharaoh'],
      ['dam', 'famous.shu'], ['dam', 'famous.halla2'], ['dam', 'famous.baddi'], ['dam', 'famous.ya_reit'], ['dam', 'famous.mnee7'], ['dam', 'famous.ya_zalameh'],
      ['dam', 'famous.hek'], ['dam', 'famous.souk_al_hamidiyeh'], ['dam', 'famous.umayyad_mosque'],
      ['dam', 'famous.damascus_jasmine'], ['dam', 'famous.mount_qasioun'],
      ['dam', 'famous.bab_touma'], ['dam', 'famous.takiyya'], ['dam', 'famous.bab_sharqi'], ['dam', 'famous.souk_bzourieh'],
      ['alp', 'famous.sabun_7alabi'], ['alp', 'famous.qal3at_7alab'], ['alp', 'famous.kibbeh_halabiyeh'],
      ['alp', 'famous.aleppo_great_mosque'], ['alp', 'famous.souk_al_madina'], ['alp', 'famous.aleppo_houses'],
      ['alp', 'famous.bab_al_faraj'], ['alp', 'famous.quweiq'], ['alp', 'famous.bab_al_hadid'],
      ['alp', 'famous.saadallah_square'], ['alp', 'famous.bab_al_nasr_aleppo'],
      ['leb', 'famous.kifak'], ['leb', 'famous.hi_kifak_ca_va'], ['leb', 'famous.yalla_bye'], ['leb', 'famous.shu'],
      ['leb', 'famous.ya_khayye'], ['leb', 'famous.ma3leish'],
      ['leb', 'famous.merci'], ['leb', 'famous.halla2'], ['leb', 'famous.bte7ke_3arabe'],
      ['leb', 'famous.walaw'], ['leb', 'famous.raouche'], ['leb', 'famous.baalbek'], ['leb', 'famous.lebanon_cedar'],
      ['leb', 'famous.byblos'], ['leb', 'famous.jeita'], ['leb', 'famous.saida'],
      ['leb', 'famous.tripoli_lb'], ['leb', 'famous.jounieh'], ['leb', 'famous.tyre'],
      ['psu', 'famous.kunafa_nabulsiyye'], ['psu', 'famous.yafa_oranges'], ['psu', 'famous.musakhan'],
      ['psu', 'famous.bab_al_amoud'], ['psu', 'famous.mount_gerizim'], ['psu', 'famous.akka'],
      ['psu', 'famous.haifa'], ['psu', 'famous.jaffa_city'], ['psu', 'famous.nazareth'],
      ['psu', 'famous.ramallah'], ['psu', 'famous.tiberias'],
      ['psr', 'famous.hassa'], ['psr', 'famous.ya_khal'], ['psr', 'famous.mawsam_el_zeitun'],
      ['psr', 'famous.yamma'], ['psr', 'famous.yaba'], ['psr', 'famous.zaki'], ['psr', 'famous.ya_3ammi'],
      ['psr', 'famous.maqluba'], ['psr', 'famous.el_kuffiyeh'], ['psr', 'famous.khubz_taboon'], ['psr', 'famous.al_khalil'],
      ['psr', 'famous.jericho'], ['psr', 'famous.gaza'], ['psr', 'famous.sebastia'], ['psr', 'famous.jenin'],
      ['psr', 'famous.bethlehem'], ['psr', 'famous.nablus'],
      ['jor', 'famous.ya_hala'], ['jor', 'famous.mansaf'], ['jor', 'famous.shai_maramiyeh'], ['jor', 'famous.petra'],
      ['jor', 'famous.jerash'], ['jor', 'famous.wadi_rum'], ['jor', 'famous.ajloun_castle'],
      ['jor', 'famous.dead_sea_jo'], ['jor', 'famous.amman_citadel'], ['jor', 'famous.umm_qais'],
      ['jor', 'famous.karak_castle'], ['jor', 'famous.aqaba'],
      ['bag', 'famous.chai'], ['bag', 'famous.istikan'], ['bag', 'famous.shari3_al_mutanabbi'],
      ['bag', 'famous.al_kadhimiya'], ['bag', 'famous.al_zawraa'], ['bag', 'famous.abu_nuwas_street'],
      ['bag', 'famous.taq_kisra'], ['bag', 'famous.tahrir_square_iq'], ['bag', 'famous.rashid_street'],
      ['bag', 'famous.karrada'],
      ['mos', 'famous.qultu'], ['mos', 'famous.kubbat_mosul'], ['mos', 'famous.al_hadba'],
      ['mos', 'famous.nineveh'], ['mos', 'famous.nabi_yunus'], ['mos', 'famous.bashtabiya'],
      ['mos', 'famous.mar_behnam'], ['mos', 'famous.telafar'], ['mos', 'famous.hatra'],
      ['mos', 'famous.bashiqa'], ['mos', 'famous.sinjar'], ['mos', 'famous.hammam_al_alil'],
      ['bas', 'famous.shatt_el_3arab'], ['bas', 'famous.masgouf'], ['bas', 'famous.basra_dates'],
      ['bas', 'famous.al_ahwar'], ['bas', 'famous.zubair'], ['bas', 'famous.abu_al_khaseeb'],
      ['bas', 'famous.qurna'], ['bas', 'famous.fao'], ['bas', 'famous.al_hartha'],
      ['bas', 'famous.al_ashar'],
      ['naj', 'famous.wesh_lonak'], ['naj', 'famous.abshir'], ['naj', 'famous.takfa'], ['naj', 'famous.al_7een'], ['naj', 'famous.wajid'], ['naj', 'famous.3asak_bkheir'],
      ['naj', 'famous.ya_taweel_el_omr'],
      ['naj', 'famous.al_turaif'], ['naj', 'famous.kingdom_tower'], ['naj', 'famous.wadi_hanifa'],
      ['naj', 'famous.souk_al_zal'], ['naj', 'famous.edge_of_world'], ['naj', 'famous.diriyah'],
      ['naj', 'famous.buraidah'], ['naj', 'famous.kharj'], ['naj', 'famous.unaizah'],
      ['hij', 'famous.mutabbaq'], ['hij', 'famous.al_balad'], ['hij', 'famous.al_haram_al_makki'],
      ['hij', 'famous.jeddah_corniche'], ['hij', 'famous.taif_roses'], ['hij', 'famous.makkah_clock'],
      ['hij', 'famous.madinah'], ['hij', 'famous.al_ula'], ['hij', 'famous.yanbu'], ['hij', 'famous.rabigh'],
      ['jiz', 'famous.mangoo_jazan'], ['jiz', 'famous.fayfa'], ['jiz', 'famous.farasan'],
      ['jiz', 'famous.dosariyah_castle'], ['jiz', 'famous.wadi_lajab'], ['jiz', 'famous.jabal_al_qahar'],
      ['jiz', 'famous.abu_areesh'], ['jiz', 'famous.bish_jizan'], ['jiz', 'famous.samta'],
      ['jiz', 'famous.sabya'], ['jiz', 'famous.al_aridhah'],
      ['shm', 'famous.3lumak'], ['shm', 'famous.labbeh'], ['shm', 'famous.hayyak'], ['shm', 'famous.wajid'], ['shm', 'famous.wesh_tabi'],
      ['shm', 'famous.abshir'], ['shm', 'famous.zein'],
      ['shm', 'famous.el_kashta'], ['shm', 'famous.aarif_fort'], ['shm', 'famous.jubbah'], ['shm', 'famous.jabal_salma'],
      ['shm', 'famous.faid'],
      ['kuw', 'famous.chetheh'], ['kuw', 'famous.diwaniyya'], ['kuw', 'famous.abraj_al_kuwait'], ['kuw', 'famous.souk_mubarakiya'],
      ['kuw', 'famous.failaka'], ['kuw', 'famous.kuwait_grand_mosque'], ['kuw', 'famous.liberation_tower'], ['kuw', 'famous.jahra'],
      ['kuw', 'famous.salmiya'], ['kuw', 'famous.ahmadi'],
      ['emi', 'famous.burj_khalifa'], ['emi', 'famous.palm_jumeirah'], ['emi', 'famous.museum_of_the_future'],
      ['emi', 'famous.sheikh_zayed_mosque'], ['emi', 'famous.louvre_abudhabi'], ['emi', 'famous.dubai_creek'],
      ['emi', 'famous.al_ain'], ['emi', 'famous.sharjah'], ['emi', 'famous.fujairah'], ['emi', 'famous.rak'],
      ['qat', 'famous.sij'], ['qat', 'famous.ya_hala'], ['qat', 'famous.souq_waqif'], ['qat', 'famous.katara'], ['qat', 'famous.thareed'],
      ['qat', 'famous.qatar_national_museum'], ['qat', 'famous.the_pearl_qatar'], ['qat', 'famous.doha_corniche'],
      ['qat', 'famous.islamic_art_museum'], ['qat', 'famous.zubarah'], ['qat', 'famous.wakra'],
      ['qat', 'famous.khor_qatar'], ['qat', 'famous.al_rayyan'],
      ['bah', 'famous.lulu_bahrain'], ['bah', 'famous.shajarat_al_hayat'], ['bah', 'famous.bab_al_bahrain'],
      ['bah', 'famous.bahrain_fort'], ['bah', 'famous.alfateh_mosque'], ['bah', 'famous.king_fahd_causeway'],
      ['bah', 'famous.muharraq'], ['bah', 'famous.riffa'], ['bah', 'famous.aali'], ['bah', 'famous.sitra'],
      ['oma', 'famous.qahwa_omani'], ['oma', 'famous.fawala'], ['oma', 'famous.7alwa_omani'],
      ['oma', 'famous.jabal_shams'], ['oma', 'famous.nizwa_fort'], ['oma', 'famous.sqb_grand_mosque'],
      ['oma', 'famous.bahla_fort'], ['oma', 'famous.muttrah_corniche'], ['oma', 'famous.sur_oman'],
      ['oma', 'famous.jabal_akhdar_oman'], ['oma', 'famous.nakhal'], ['oma', 'famous.rustaq'],
      ['dho', 'famous.kharif'], ['dho', 'famous.buyot_al_luban'], ['dho', 'famous.mashakek'], ['dho', 'famous.salalah'],
      ['dho', 'famous.wadi_darbat'], ['dho', 'famous.al_mughsail'], ['dho', 'famous.taqah_castle'], ['dho', 'famous.sumhuram'],
      ['dho', 'famous.mirbat'], ['dho', 'famous.ubar'], ['dho', 'famous.al_baleed'], ['dho', 'famous.jabal_samhan'],
      ['dho', 'famous.raysut'],
      ['san', 'famous.qishr'], ['san', 'famous.bint_al_sahn'], ['san', 'famous.bab_al_yemen'], ['san', 'famous.souk_al_milh'], ['san', 'famous.sanaa_great_mosque'],
      ['san', 'famous.dar_al_hajar'], ['san', 'famous.saleh_mosque'], ['san', 'famous.jabal_nuqum'], ['san', 'famous.national_museum_ye'], ['san', 'famous.ghumdan'], ['san', 'famous.bab_shaub'],
      ['ade', 'famous.shahi_3adani'], ['ade', 'famous.kareeter'], ['ade', 'famous.malooh'], ['ade', 'famous.tawila_tanks'], ['ade', 'famous.port_aden'],
      ['ade', 'famous.sira_fortress'], ['ade', 'famous.khor_maksar'], ['ade', 'famous.tawahi'], ['ade', 'famous.mansoura_aden'], ['ade', 'famous.sheikh_othman'], ['ade', 'famous.maalla'], ['ade', 'famous.buraiqeh'],
      ['had', 'famous.shibam'], ['had', 'famous.3asal_do3an'], ['had', 'famous.mandi'], ['had', 'famous.madhbi'], ['had', 'famous.tarim'],
      ['had', 'famous.al_mukalla'], ['had', 'famous.sayun'], ['had', 'famous.wadi_doan'], ['had', 'famous.shihr'], ['had', 'famous.ghayl_bawazir'], ['had', 'famous.qatn'], ['had', 'famous.sayun_palace'], ['had', 'famous.wadi_al_ain'],
      ['sud', 'famous.zol'], ['sud', 'famous.7abbabak'], ['sud', 'famous.shinu'],
      ['sud', 'famous.tuti_island'], ['sud', 'famous.two_niles'], ['sud', 'famous.meroe'], ['sud', 'famous.omdurman'], ['sud', 'famous.port_sudan'], ['sud', 'famous.kassala'], ['sud', 'famous.atbara'], ['sud', 'famous.el_obeid'],
      ['chd', 'famous.ndjamena'], ['chd', 'famous.lake_chad'], ['chd', 'famous.zakouma'], ['chd', 'famous.abeche'], ['chd', 'famous.ennedi'], ['chd', 'famous.sarh'], ['chd', 'famous.moundou'], ['chd', 'famous.ati'], ['chd', 'famous.faya'],
      ['mar', 'famous.atay'], ['mar', 'famous.jemaa_el_fna'], ['mar', 'famous.hassan_ii_mosque'], ['mar', 'famous.marrakech'],
      ['mar', 'famous.fes'], ['mar', 'famous.agadir'], ['mar', 'famous.essaouira'], ['mar', 'famous.rabat'],
      ['mar', 'famous.meknes'], ['mar', 'famous.casablanca'],
      ['jeb', 'famous.shefshawen'], ['jeb', 'famous.aicha_kandicha'], ['jeb', 'famous.tetouan'], ['jeb', 'famous.assilah'], ['jeb', 'famous.tangier'],
      ['jeb', 'famous.rif_mountains'], ['jeb', 'famous.alhoceima'], ['jeb', 'famous.nador'], ['jeb', 'famous.ouazzane'], ['jeb', 'famous.larache'], ['jeb', 'famous.martil'], ['jeb', 'famous.ketama'], ['alg', 'famous.rai_music'], ['alg', 'famous.casbah_algiers'], ['alg', 'famous.maqam_echahid'], ['alg', 'famous.ketchaoua'], ['alg', 'famous.oran'], ['alg', 'famous.constantine'], ['alg', 'famous.tlemcen'], ['alg', 'famous.tipaza'], ['alg', 'famous.setif'], ['alg', 'famous.bejaia'], ['tun', 'famous.carthage'], ['tun', 'famous.sidi_bou_said'], ['tun', 'famous.zitouna'], ['tun', 'famous.hammamet'],
      ['tun', 'famous.kairouan'], ['tun', 'famous.sousse'], ['tun', 'famous.djerba'], ['tun', 'famous.monastir'],
      ['tun', 'famous.sfax'], ['tun', 'famous.bizerte'],
      ['tri', 'famous.bazeen'], ['tri', 'famous.red_castle'], ['tri', 'famous.old_town_tripoli'], ['tri', 'famous.sabratha'], ['tri', 'famous.zuwara'],
      ['tri', 'famous.ghadames'], ['tri', 'famous.leptis'], ['tri', 'famous.misrata'], ['tri', 'famous.zliten'], ['tri', 'famous.tajoura'], ['tri', 'famous.zawiya'],
      ['ben', 'famous.mbatten'], ['ben', 'famous.souk_el_jarid'], ['ben', 'famous.jami3at_benghazi'],
      ['ben', 'famous.jabal_al_akhdar'], ['ben', 'famous.cyrene'], ['ben', 'famous.al_bayda'], ['ben', 'famous.tobruk'],
      ['ben', 'famous.al_marj'], ['ben', 'famous.derna'], ['ben', 'famous.qubba'], ['ben', 'famous.ajdabiya'],
      ['has', 'famous.chinguetti'], ['has', 'famous.ouadane'], ['has', 'famous.nouakchott'], ['has', 'famous.banc_darguin'], ['has', 'famous.oualata'], ['has', 'famous.atar'], ['has', 'famous.tidjikja'], ['has', 'famous.kiffa'], ['has', 'famous.nema'],
      ['cnl', 'famous.new_suez_canal'], ['cnl', 'famous.el_qantara'], ['cnl', 'famous.bitter_lakes'], ['cnl', 'famous.ain_sokhna'],
      ['cnl', 'famous.galala_city'], ['cnl', 'famous.port_tawfik'], ['cnl', 'famous.fayed'], ['cnl', 'famous.tell_el_kebir'],
      ['cnl', 'famous.abu_suweir'], ['cnl', 'famous.qassassin'], ['cnl', 'famous.nefisha'],
      ['bdw', 'famous.tamr_siwa'], ['bdw', 'famous.sadu'], ['bdw', 'famous.jabal_dakrur'], ['bdw', 'famous.shali_fortress'],
      ['bdw', 'famous.gebel_mawta'], ['bdw', 'famous.siwa_olives'], ['bdw', 'famous.salloum'], ['bdw', 'famous.dabaa'],
      ['bdw', 'famous.fatnas'], ['bdw', 'famous.ras_el_hekma'], ['bdw', 'famous.rommel_beach'],
    ])
    for (const [dialectId, id] of sourced) {
      const p = getFamous(dialectId, id)!
      expect(p.noteSources).toHaveLength(p.singleSourceReason ? 1 : 2)
      expect(validateNoteSources(p)).toEqual([])
    }
  })

  it('accepts one source only when the card states why one is enough', () => {
    const p = phrase()
    p.noteSources = [p.noteSources![0]]
    delete p.singleSourceReason
    expect(validateNoteSources(p)).toContain('a single note source requires a stated reason')
    p.singleSourceReason = 'The source states the meaning verbatim and cites a dated attestation.'
    expect(validateNoteSources(p)).toEqual([])
    p.noteSources = [phrase().noteSources![0], phrase().noteSources![1]]
    expect(validateNoteSources(p)).toContain('single source reason applies only to a card with one source')
  })

  it('accepts absent citations without implying anything about a note', () => {
    const p = phrase()
    delete p.noteSources
    expect(validateNoteSources(p)).toEqual([])
  })

  it('requires bilingual notes and source labels', () => {
    const p = phrase()
    p.noteAr = ''
    p.noteSources![0].title = ' '
    expect(validateNoteSources(p)).toContain('note sources require a note in both languages')
    expect(validateNoteSources(p)).toContain('note source requires Arabic and English titles')
  })

  it('rejects empty citation lists and duplicate destinations', () => {
    const p = phrase()
    p.noteSources!.push(p.noteSources![0])
    expect(validateNoteSources(p)).toContain('duplicate note source URL')
    p.noteSources = []
    expect(validateNoteSources(p)).toContain('note sources must be a non-empty list')
  })

  it('rejects unsafe, relative, malformed and credential-bearing URLs', () => {
    for (const url of ['javascript:void(0)', 'http://example.org/', '/source', 'not a URL', 'https://user:pass@example.org/', ' https://example.org/']) {
      expect(isSafeSourceUrl(url), url).toBe(false)
      const p = phrase()
      p.noteSources![0].url = url
      expect(validateNoteSources(p)).toContain('note source requires an HTTPS URL without credentials')
    }
    expect(isSafeSourceUrl('https://example.org/source')).toBe(true)
    expect(isSafeSourceUrl('http://i3l.univ-grenoble-alpes.fr/~bonzid/makki/ar/lexique/x')).toBe(true)
    expect(isSafeSourceUrl('http://other.example.org/source')).toBe(false)
  })

  it('connects citation checks to the normal content gate', () => {
    const broken = structuredClone(famousContent)
    broken.dialects.psr.find((p) => p.id === 'famous.maqluba')!.noteSources![0].url = '/bad'
    expect(validateContent(content, undefined, broken).some((e) => e.includes('note source requires an HTTPS URL'))).toBe(true)
  })
})

describe('note source disclosure', () => {
  it('renders nothing when citations are absent or unsafe', () => {
    expect(renderToStaticMarkup(createElement(NoteSources, { lang: 'en' }))).toBe('')
    expect(renderToStaticMarkup(createElement(NoteSources, { lang: 'en', sources: [] }))).toBe('')
    expect(renderToStaticMarkup(createElement(NoteSources, { lang: 'en', sources: [{ title: 'Source', titleAr: 'مصدر', url: '/bad' }] }))).toBe('')
  })

  it('uses a collapsed native disclosure, scoped labels and safe external links in both languages', () => {
    const p = phrase()
    for (const lang of ['ar', 'en'] as const) {
      const html = renderToStaticMarkup(createElement(NoteSources, { lang, sources: p.noteSources }))
      expect(html).toContain('<details')
      expect(html).toContain('<summary')
      expect(html).not.toContain(' open=')
      expect(html).toContain('target="_blank"')
      expect(html).toContain('rel="noopener noreferrer"')
      expect(html).toContain(lang === 'ar' ? 'مصادر الشرح' : 'Sources for this note')
      expect(html).toContain(lang === 'ar' ? 'ليست توثيقًا للنطق أو المثال' : 'not pronunciation or example verification')
      expect(html).toContain(lang === 'ar' ? p.noteSources![0].titleAr : p.noteSources![0].title)
      expect(html).toContain(lang === 'ar' ? 'يفتح في علامة تبويب جديدة' : 'opens in a new tab')
    }
  })
})


describe('source disclosure surfaces', () => {
  it('shows citations with a sourced famous card but not an unsourced card', () => {
    const sourced = renderToStaticMarkup(createElement(FamousCard, { dialectId: 'psr', phrase: phrase() }))
    expect(sourced).toContain('<details')
    expect(sourced).toContain(phrase().noteSources![0].url)
    const withoutSources = phrase()
    delete withoutSources.noteSources
    expect(renderToStaticMarkup(createElement(FamousCard, { dialectId: 'psr', phrase: withoutSources }))).not.toContain('<details')
  })

  it('keeps citations on the daily phrase note too', () => {
    const spy = vi.spyOn(contentModule, 'phraseOfTheDay').mockReturnValue({ dialectId: 'psr', phrase: phrase() })
    try {
      const html = renderToStaticMarkup(createElement(FamousGrid))
      expect(html).toContain('<details')
      expect(html).toContain(phrase().noteSources![0].url)
    } finally {
      spy.mockRestore()
    }
  })
})
