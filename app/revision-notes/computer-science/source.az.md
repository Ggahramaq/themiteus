# THEMITEUS PREP — İnformatika üzrə konspekt

Cambridge IGCSE İnformatika (0478) • 2026–2028-ci illərin proqramı • Tam konspekt: 1–10-cu mövzular.

1-ci imtahan vərəqi: 1–6-cı mövzular. 2-ci imtahan vərəqi: 7–10-cu mövzular. Nömrələmə hər mövzu daxilində ardıcıldır. Təriflər və izahlar yığcam, müstəqil cümlələrdir; vurğulanmış cədvəllərdə imtahan üçün vacib amillər, üstünlüklər, çatışmazlıqlar və xüsusiyyətlər göstərilir. Bütün işlənmiş nümunələr və diaqramlar müstəqil hazırlanıb. 7, 9 və 10-cu mövzulardakı alt bölmələr tədris üçün redaktə edilmiş başlıqlardır. Mənbələr və əhatə dairəsi üçün ayrıca dəyişikliklər jurnalına baxın.

## Mündəricat

- Mövzu 1. Verilənlərin təsviri
  - Alt mövzu 1.1 Say sistemləri
  - Alt mövzu 1.2 Mətn, səs və təsvirlər
  - Alt mövzu 1.3 Verilənlərin saxlanması və sıxılması
- Mövzu 2. Verilənlərin ötürülməsi
  - Alt mövzu 2.1 Verilənlərin ötürülməsi növləri və üsulları
  - Alt mövzu 2.2 Xətaların aşkarlanması üsulları
  - Alt mövzu 2.3 Şifrələmə
- Mövzu 3. Aparat təminatı
  - Alt mövzu 3.1 Kompüter arxitekturası
  - Alt mövzu 3.2 Daxiletmə və çıxış qurğuları
  - Alt mövzu 3.3 Verilənlərin saxlanması
  - Alt mövzu 3.4 Şəbəkə aparat təminatı
- Mövzu 4. Proqram təminatı
  - Alt mövzu 4.1 Proqram təminatının növləri və kəsilmələr
  - Alt mövzu 4.2 Proqramlaşdırma dilləri, translyatorlar və inteqrasiya olunmuş proqramlaşdırma mühitləri
- Mövzu 5. İnternet və onun tətbiqi
  - Alt mövzu 5.1 İnternet və Ümumdünya Hörümçək Toru
  - Alt mövzu 5.2 Rəqəmsal valyuta
  - Alt mövzu 5.3 Kibertəhlükəsizlik
- Mövzu 6. Avtomatlaşdırılmış və yeni yaranan texnologiyalar
  - Alt mövzu 6.1 Avtomatlaşdırılmış sistemlər
  - Alt mövzu 6.2 Robototexnika
  - Alt mövzu 6.3 Süni intellekt
- Mövzu 7. Alqoritmlərin hazırlanması və məsələlərin həlli
  - Alt mövzu 7.1 Proqramın hazırlanmasının həyat dövrü və dekompozisiya
  - Alt mövzu 7.2 Standart alqoritmlər
  - Alt mövzu 7.3 Validasiya, verifikasiya, sınaq və izləmə cədvəlləri
- Mövzu 8. Proqramlaşdırma
  - Alt mövzu 8.1 Proqramlaşdırma anlayışları
  - Alt mövzu 8.2 Massivlər
  - Alt mövzu 8.3 Fayllarla işləmə
  - İmtahan məşqi: Birləşdirilmiş ssenari (7–8-ci mövzular)
- Mövzu 9. Verilənlər bazaları
  - Alt mövzu 9.1 Bircədvəlli verilənlər bazaları və verilənlər tipləri
  - Alt mövzu 9.2 SQL sorğuları
- Mövzu 10. Bul məntiqi
  - Alt mövzu 10.1 Məntiq elementləri və doğruluq cədvəlləri
  - Alt mövzu 10.2 Məntiq sxemləri, ifadələr və məsələ şərtləri

## İmtahan texnikası

**1-ci imtahan vərəqi:** dəqiq texniki terminlərdən istifadə edin və hər mexanizmi kontekstdə izah edin. **2-ci imtahan vərəqi:** alqoritmin icrasını izləyin, göstərilən verilənlər tiplərindən istifadə edin, diaqramların giriş və çıxışlarını işarələyin və Cambridge psevdokod sintaksisinə əməl edin. Tələb olunan cavab formatını istifadə edin; 15 ballıq ssenari üçün psevdokod, Python, Visual Basic və ya Java proqramlaşdırma dillərindən istifadə edilə bilər.

Mənbə: təqdim edilmiş Cambridge IGCSE İnformatika 0478 proqramı (2026–2028), 6-cı versiya.

# Mövzu 1. Verilənlərin təsviri

## Alt mövzu 1.1 Say sistemləri

### Təriflər

1. **İkilik say sistemi** - 0 və 1 rəqəmlərindən istifadə edən, əsası iki olan say sistemidir.

2. **Onluq say sistemi** - 0-dan 9-dək rəqəmlərdən istifadə edən, əsası on olan say sistemidir.

3. **Onaltılıq say sistemi** - 0–9 rəqəmlərindən və 10–15 qiymətlərini göstərmək üçün A–F hərflərindən istifadə edən, əsası on altı olan say sistemidir.

4. **Bit** - 0 və ya 1 qiymətli bir ikilik rəqəmdir.

5. **Analoq verilənlər** - Fasiləsiz dəyişən və müəyyən intervalda istənilən qiymət ala bilən verilənlərdir.

6. **Rəqəmsal verilənlər** - Diskret qiymətlərdən istifadə etməklə təsvir olunan verilənlərdir; kompüterlər onları ikilik formada təsvir edir.

7. **Registr** - Mərkəzi prosessorun daxilində verilənləri, əmrləri və ya ünvanları müvəqqəti saxlayan kiçik və sürətli yaddaş sahəsidir.

8. **Məntiq elementi** - İkilik girişlər üzərində Bul əməliyyatı apararaq ikilik çıxış verən elektron dövrədir.

9. **Daşma** - Hesablamanın nəticəsi mövcud bitlərlə təsvir edilə bilən diapazondan kənara çıxdıqda yaranan xətadır.

10. **Məntiqi ikilik sürüşdürmə** - Sabit ölçülü registrdə bitlərin sola və ya sağa sürüşdürülməsi, kənara çıxan bitlərin atılması və boş mövqelərin sıfırla doldurulmasıdır.

11. **Əlavə kod** - Ən böyük mərtəbəli bitin mənfi mərtəbə qiymətinə malik olduğu işarəli ikilik tam ədədlərin təsviri üsuludur.

### Əsas müddəalar və imtahan məşqləri

12. **Kompüterlər niyə ikilik say sistemindən istifadə edir** - Elektron dövrələrin 0 və 1 ilə təsvir olunan iki fərqli vəziyyəti var. Verilənlər və əmrlər ikilik formada saxlanılır və emal edilir; məntiq elementləri bitləri emal edir, registrlər isə onları müvəqqəti saxlayır.

13. **Mərtəbə qiyməti və mövqe** - Mövqeli say sisteminin əsası b-dir. Ən sağdakı rəqəmdən başlayaraq 0-cı mövqenin çəkisi b⁰ = 1, 1-ci mövqenin çəkisi b¹ = b, 2-ci mövqenin çəkisi b² və s. olur. Sola hər bir mövqe keçdikdə çəki əsasa vurulur, sağa keçdikdə isə əsasa bölünür. Sıfırdan fərqli hər bir əsas üçün b⁰ = b¹ ÷ b = 1. Buna görə əsas 2, 10 və ya 16 olsa belə, birinci (ən sağdakı) mərtəbənin çəkisi 1 olmalıdır.

    > **Mərtəbə qiyməti = bᵖ**  
    > Mərtəbə qiyməti = sağdan sıfırla başlayaraq sayılan mövqe nömrəsi qüvvətinə yüksəldilmiş əsas.

    ![İkilik, onluq və onaltılıq say sistemlərində mövqe çəkilərinin əsasa uyğun artmasının səbəbi.](cs_diagrams/base_weights.png)
    *İkilik, onluq və onaltılıq say sistemlərində mövqe çəkilərinin əsasa uyğun artmasının səbəbi.*

14. **İkilik mərtəbə qiymətləri cədvəli** - İşarəsiz 8 bitlik ədəddə soldan sağa çəkilər 128, 64, 32, 16, 8, 4, 2, 1-dir. Ən sağdakı bit ən kiçik mərtəbəli bit (LSB), ən soldakı isə ən böyük mərtəbəli bitdir (MSB). 16 bit üçün soldan sağa əlavə çəkilər 32768, 16384, 8192, 4096, 2048, 1024, 512, 256 (2¹⁵-dən 2⁸-dək) olur, ardınca ilkin səkkiz çəki gəlir. Əvvəldəki sıfırlar qiyməti dəyişmir.

15. **İkilik sistemdən onluq sistemə (qısa ədədlər üçün ən sürətli üsul)** - Bitlərin altına ikilik çəkiləri yazın, sonra yalnız biti 1 olan çəkiləri toplayın. Sıfır bitləri nəzərə almayın. Misal: 10101101 = 128 + 32 + 8 + 4 + 1 = 173. Daha uzun ədədlər üçün alternativ üsul soldan sağa oxumaq, hər dəfə cari cəmi ikiqat artırmaq və növbəti biti əlavə etməkdir. Misal: 1011 üçün cari cəmlər 1, 2, 5, 11-dir.

    ![İkilik sistemdən onluğa: mövqe, qüvvət, rəqəm və töhfə uyğunlaşdırılır; yalnız beş sıfırdan fərqli töhfə toplanır.](cs_diagrams/binary_weights.png)
    *İkilik sistemdən onluğa: mövqe, qüvvət, rəqəm və töhfə uyğunlaşdırılır; yalnız beş sıfırdan fərqli töhfə toplanır.*

16. **Onluq sistemdən ikiliyə (sürətli mərtəbə qiyməti üsulu)** - Ədədi aşmayan ən böyük çəkidən (və ya tələb olunan bit sayının ən soldakı çəkisindən) başlayın. Çəki uyğun gəlirsə, 1 yazın və həmin çəkini çıxın; əks halda 0 yazın. 1-ə qədər bütün kiçik çəkilər üçün davam edin. Misal: 173 = 128 + 32 + 8 + 4 + 1, deməli onun 8 bitlik təsviri 10101101-dir. Sıfır üçün bütün bitləri sıfır yazın.

    ![Onluq sistemdən ikiliyə: qalan qiyməti sütunun çəkisi ilə müqayisə edərək hər biti müəyyənləşdirin.](cs_diagrams/denary_binary_fast.png)
    *Onluq sistemdən ikiliyə: qalan qiyməti sütunun çəkisi ilə müqayisə edərək hər biti müəyyənləşdirin.*

17. **Onluq sistemdən ikiliyə (alternativ bölmə üsulu)** - Təkrarən 2-yə bölün və hər addımda qalığı (0 və ya 1) qeyd edin, qismət sıfır olduqda dayanın. Qalıqları aşağıdan yuxarıya doğru oxuyun. Müəyyən bit sayı tələb olunursa, əvvələ sıfırlar əlavə edin. Bu üsul istənilən mənfi olmayan tam ədəd üçün işləyir və mərtəbə qiymətləri cədvəli olmadıqda faydalıdır.

    ![173-ün təkrarən 2-yə bölünməsi; yuxarı ox düzgün oxuma istiqamətini göstərir.](cs_diagrams/denary_binary_div.png)
    *173-ün təkrarən 2-yə bölünməsi; yuxarı ox düzgün oxuma istiqamətini göstərir.*

18. **Onaltılıq rəqəmlər cədvəli** - Hər onaltılıq rəqəm tam olaraq dörd ikilik biti təsvir edir, çünki 16 = 2⁴. Dörd çəkini (8, 4, 2, 1) və altı hərfin qiymətini öyrənin: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. Bütün cədvəli əzbərləmədən yenidən qura bilərsiniz.

    | Onluq | İkilik | Onaltılıq | Onluq | İkilik | Onaltılıq |
    | --- | --- | --- | --- | --- | --- |
    | 0 | 0000 | 0 | 8 | 1000 | 8 |
    | 1 | 0001 | 1 | 9 | 1001 | 9 |
    | 2 | 0010 | 2 | 10 | 1010 | A |
    | 3 | 0011 | 3 | 11 | 1011 | B |
    | 4 | 0100 | 4 | 12 | 1100 | C |
    | 5 | 0101 | 5 | 13 | 1101 | D |
    | 6 | 0110 | 6 | 14 | 1110 | E |
    | 7 | 0111 | 7 | 15 | 1111 | F |

19. **İkilik sistemdən onaltılığa (sürətli dörd bitli qruplaşdırma)** - Sağdan başlayaraq ikilik ədədi dörd bitli qruplara ayırın. İlk qrup natamamdırsa, yalnız sol tərəfə sıfırlar əlavə edin. 8, 4, 2, 1 çəkilərindən istifadə etməklə hər qrupu ayrı-ayrılıqda çevirin, sonra uyğun onaltılıq rəqəmi yazın. Onluq sistem vasitəsilə çevirmə də işləyir, lakin adətən daha ləngdir. Misal: 10101101 = 1010 1101 = AD. Sıfır əlavə etmə nümunəsi: 110101 = 0011 0101 = 35.

    ![İkilik sistemdən onaltılığa: iki müstəqil qrup A və D-yə çevrilir.](cs_diagrams/binary_hex_fast.png)
    *İkilik sistemdən onaltılığa: iki müstəqil qrup A və D-yə çevrilir.*

20. **Onaltılıq sistemdən ikiliyə (sürətli dörd bitli açılım)** - Hər onaltılıq rəqəmi ayrı-ayrılıqda dörd bitlik ikilik ekvivalentinə çevirin, sonra qrupları ilkin ardıcıllıqla birləşdirin. Daxili sıfırları saxlayın: 3F = 0011 1111; 20 = 0010 0000 (və ya əvvəldəki sıfırlar olmadan 100000). Tələb olunan bit sayından istifadə edin; münasib olduqda yalnız əvvəldəki sıfırları əlavə edin və ya silin.

    ![Onaltılıq sistemdən ikiliyə: hər rəqəmi sıfırlar daxil olmaqla dörd bitə açın.](cs_diagrams/hex_binary_fast.png)
    *Onaltılıq sistemdən ikiliyə: hər rəqəmi sıfırlar daxil olmaqla dörd bitə açın.*

21. **Onaltılıq sistemdən onluğa (sürətli mövqeli üsul)** - Sağdan başlayaraq 16-nın qüvvətlərini yazın: 16⁰ = 1, 16¹ = 16, 16² = 256 və 16³ = 4096. Hərfləri onluq qiymətlərlə əvəz edin, hər rəqəmi müvafiq çəkisinə vurun və toplayın. İki rəqəmli onaltılıq ədəd üçün sadəcə ilk rəqəmi 16-ya vurub son rəqəmi əlavə edin: AD = 10 × 16 + 13 = 173.

    ![Üçrəqəmli nümunə: BF6 = 11 × 256 + 15 × 16 + 6 = 3062.](cs_diagrams/hex_den_fast.png)
    *Üçrəqəmli nümunə: BF6 = 11 × 256 + 15 × 16 + 6 = 3062.*

22. **Onluq sistemdən onaltılığa (sürətli qismət və qalıq üsulu)** - 0-dan 255-dək qiyməti bir dəfə 16-ya bölün: qismət ilk onaltılıq rəqəm, qalıq isə son onaltılıq rəqəmdir. İki rəqəm tələb olunmadıqda əvvəldəki sıfırı buraxın. 10–15 qiymətlərini A–F hərflərinə çevirin. Misal: 173 = 10 × 16 + 13, deməli AD-dir. Daha böyük qiymət üçün qismət sıfıra çatana qədər təkrarən 16-ya bölün, sonra qalıqları aşağıdan yuxarı oxuyun. Alternativ olaraq 16-nın qüvvətlərinin ən böyük uyğun qatlarını çıxın: 3062 − (11 × 256) = 246; 246 − (15 × 16) = 6; rəqəmlər B, F, 6-dır.

    ![Onluq sistemdən onaltılığa: 173 üçün bir bölmə, sonra 3062 üçün təkrarlanan bölmələr.](cs_diagrams/den_hex_fast.png)
    *Onluq sistemdən onaltılığa: 173 üçün bir bölmə, sonra 3062 üçün təkrarlanan bölmələr.*

23. **İmtahanda ən sürətli üsulu seçin** - Verilən əsaslar arasında birbaşa çevirmə aparın. İkilik və onaltılıq sistemlər üçün dörd bitli qruplar onluq sistem vasitəsilə çevirmədən daha sürətlidir. Onluq sistemlə bağlı çevirmələrdə mərtəbə qiymətləri və ya qismət və qalıqdan istifadə edin. Bunlar şifahi və yazılı hesablamanın tövsiyə olunan üsullarıdır; yalnız bir konkret üsuldan istifadə tələb olunmur.

    | Çevirmə | Tövsiyə olunan üsul | Yoxlama |
    | --- | --- | --- |
    | İkilik → onluq | 1 bitlərinin çəkilərini toplayın | 10101101 → 173 |
    | Onluq → ikilik | 2-nin uyğun qüvvətlərini çıxın | 173 → 10101101 |
    | İkilik → onaltılıq | Sağdan dörd bitli qruplara ayırın | 10101101 → AD |
    | Onaltılıq → ikilik | Hər rəqəmi dörd bitə açın | AD → 10101101 |
    | Onaltılıq → onluq | 16-nın qüvvətlərinə vurun və toplayın | AD → 173 |
    | Onluq → onaltılıq | 16-ya bölün; qalıqlardan istifadə edin | 173 → AD |

24. **İmtahan yoxlamaları və 16 bitlik məşq** - 4 bitlik qrup bir onaltılıq rəqəmdir; 8 bit iki, 16 bit isə dörd onaltılıq rəqəmdir. 1000 üçün, 1000 = 512 + 256 + 128 + 64 + 32 + 8 = 0000 0011 1110 1000 = 03E8; E = 14. Sabit bit sayı tələb olunmursa, 3E8 və 03E8 eyni ədədi təsvir edir. Əsasları həmişə fərqləndirin, yalnız həmin əsasda keçərli rəqəmlərdən istifadə edin və tələb olunan başlanğıc sıfırları saxlayın. Cavabları geriyə çevirməklə yoxlayın.

25. **Onaltılıq say sisteminin tətbiqləri** - MAC ünvanları, IPv6 ünvanları, rəng kodları və maşın kodu/xəta diaqnostikası. Daha qısa təsvir insanların uzun ikilik qiymətləri oxumasını, daxil etməsini və yoxlamasını asanlaşdırır; əsas saxlanılan bitləri dəyişdirmir.

26. **İkilik toplama** - Sağdan sola işləyin; cəm 2 və ya 3 olduqda növbəti sütuna 1 köçürün. 0+0=0, 0+1=1, 1+1=10, 1+1+1=11. Misal: 01101100 + 00101011 = 10010111 (108 + 43 = 151).

    ![Köçürmə və daşma nümunəli sütun üzrə toplama.](cs_diagrams/binary_add.png)
    *Köçürmə və daşma nümunəli sütun üzrə toplama.*

27. **İşarəsiz qiymətlər diapazonu** - n bitdə saxlanıla bilən ən böyük işarəsiz ədəd 2ⁿ − 1-dir; 8 bit 0–255 aralığını saxlaya bilər. 200 və 100-ü toplamaq üçün 9 bit lazımdır (300); 8 bitdə yalnız aşağı mərtəbəli 8 bit qalır, buna görə daşma baş verir.

    > **Maksimal işarəsiz qiymət = 2ⁿ − 1**  
    > Maksimal qiymət = iki üstü bitlərin sayı çıxılsın bir.

28. **Məntiqi sürüşdürmələr** - Sıfırdan fərqli bitlər itirilmədikdə n mövqe sola sürüşdürmə işarəsiz qiyməti 2ⁿ-ə vurur; sağa sürüşdürmə 2ⁿ-ə bölür və qalığı atır. Həmişə eyni sayda bit göstərin.

    ![Eyni 8 bitlik qiymət üzərində iki məntiqi sürüşdürmə; sıfırlar daxil olur, bitlər çıxır.](cs_diagrams/shifts.png)
    *Eyni 8 bitlik qiymət üzərində iki məntiqi sürüşdürmə; sıfırlar daxil olur, bitlər çıxır.*

29. **İşarəli qiymətlər** - 8 bitlik əlavə kodda çəkilər −128, 64, 32, 16, 8, 4, 2, 1-dir. Diapazon: −128-dən +127-dək. Mənfi ədəd üçün onun müsbət modulunu 8 bitlə yazın, hər biti tərsinə çevirin və 1 əlavə edin. Misal −25: 00011001 → 11100110 → 11100111.

    > **İşarəli diapazon = −2ⁿ⁻¹-dən 2ⁿ⁻¹ − 1-dək**  
    > Minimum = iki üstü (bitlərin sayı − 1) ifadəsinin mənfisi; maksimum = iki üstü həmin qüvvət çıxılsın bir.

30. **Əlavə kodun dekodlaşdırılması** - İşarəli mərtəbə qiymətlərini toplayın. 11100111 = −128 + 64 + 32 + 4 + 2 + 1 = −25. Əvvəldəki 1 mənfi qiyməti göstərir; işarə bitini silməyin.

    ![İşarəli mərtəbə qiyməti ilə həlli göstərilən çevirmə.](cs_diagrams/twos_complement.png)
    *İşarəli mərtəbə qiyməti ilə həlli göstərilən çevirmə.*

## Alt mövzu 1.2 Mətn, səs və təsvirlər

### Təriflər

31. **Simvollar dəsti** - Hər simvola ikilik formada təsvir edilə bilməsi üçün unikal ədədi kod təyin edilən simvollar toplusudur.

32. **ASCII** - Əsas latın hərfləri, rəqəmlər, durğu işarələri və idarəetmə simvolları üçün simvol kodlaşdırma standartıdır; standart ASCII 7 bitdən istifadə edir.

33. **Unicode** - Müxtəlif dillər və emojilər də daxil olmaqla daha geniş simvol və işarələr toplusunu əhatə edən simvol kodlaşdırma standartıdır.

34. **Diskretləşdirmə tezliyi** - Saniyədə götürülən səs nümunələrinin sayıdır və herslə ölçülür.

35. **Nümunənin bit dərinliyi** - Hər səs nümunəsinin amplitudasını saxlamaq üçün istifadə olunan bitlərin sayıdır.

36. **Piksel** - Rastr təsvirin ən kiçik elementidir.

37. **Təsvirin ayırdetmə qabiliyyəti** - Təsvirin üfüqi və şaquli istiqamətdə piksel sayı ilə ifadə olunan ölçüləridir.

38. **Rəng dərinliyi** - Hər pikselin rəngini təsvir etmək üçün istifadə olunan bitlərin sayıdır.

### Əsas müddəalar və imtahan məşqləri

39. **Mətnin təsviri** - Hər simvol ikilik formada saxlanılan ədədi kodla uyğunlaşdırılır. Standart ASCII 128 koda malikdir; Unicode daha çox simvolu dəstəkləyir və kodlaşdırmadan asılı olaraq hər simvol üçün daha çox bit tələb edə bilər. Unicode-un hər simvolunun həmişə 16 bit olduğunu iddia etməyin.

40. **ASCII və Unicode-un xüsusiyyətləri**

    | Xüsusiyyət | İmtahan üçün vacib məqam |
    | --- | --- |
    | **ASCII** | Standart ASCII 128 kod üçün 7 bitdən istifadə edir; genişləndirilmiş 8 bitlik dəst 256 kodu təsvir edə bilər. |
    | **Unicode** | Daha geniş simvolları, dilləri və işarələri dəstəkləyir; bitlərin sayı kodlaşdırmadan asılıdır. |
    | **Məqsəd** | Hər ikisi ikilik formada saxlanıla bilən simvol kodu qiymətləri təyin edir; Unicode ASCII-də olmayan simvolları təsvir edə bilir. |

41. **Səsin çevrilməsi** - Mikrofon səsi analoq elektrik siqnalına çevirir. Analoq-rəqəm çeviricisi (ADC) onun amplitudasından bərabər zaman intervallarında nümunələr götürür, hər nümunəni kvantlaşdırır və ikilik formada təsvir edir. Rəqəm-analoq çeviricisi (DAC) səsləndirmə üçün rəqəmsal nümunələri analoq siqnala çevirir.

    ![Analoq dalğa, bərabər intervallı nümunələr və diskret kvantlaşdırma səviyyələri.](cs_diagrams/sampling.png)
    *Analoq dalğa, bərabər intervallı nümunələr və diskret kvantlaşdırma səviyyələri.*

42. **Səs keyfiyyətinə və fayl ölçüsünə təsir edən amillər**

    | Amil | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Diskretləşdirmə tezliyi** | Saniyədə daha çox nümunə dalğanın dəyişmələrini daha dəqiq təsvir edir və fayl ölçüsünü artırır. |
    | **Nümunənin bit dərinliyi** | Hər nümunəyə daha çox bit ayrılması daha çox amplituda səviyyəsi verir, dəqiqliyi və fayl ölçüsünü artırır. |

    > **Amplituda səviyyələri = 2ᵇ**  
    > Mövcud nümunə səviyyələrinin sayı = nümunənin bit dərinliyi qüvvətinə yüksəldilmiş iki.

43. **Rastr təsvirin göstərilməsi** - Təsvir piksellər massivi kimi saxlanılır. İkilik kod hər pikselin rəngini rəng dərinliyindən istifadə etməklə qeyd edir; metaverilənlər eni, hündürlüyü və digər məlumatları saxlaya bilər.

    ![Piksel toru və iki bitlik rəng palitrası.](cs_diagrams/pixels.png)
    *Piksel toru və iki bitlik rəng palitrası.*

44. **Təsvirin keyfiyyətinə və fayl ölçüsünə təsir edən amillər**

    | Amil | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Təsvirin ayırdetmə qabiliyyəti** | Daha çox piksel daha incə detalları göstərir və fayl ölçüsünü artırır. |
    | **Rəng dərinliyi** | Hər pikselə daha çox bit ayrılması daha çox rəngə imkan verir və fayl ölçüsünü artırır. |

    > **Mümkün rənglər = 2ᵇ**  
    > Mümkün rənglərin sayı = bitlə ifadə olunan rəng dərinliyi qüvvətinə yüksəldilmiş iki.

## Alt mövzu 1.3 Verilənlərin saxlanması və sıxılması

### Təriflər

45. **Yarım bayt** - Dörd bitdən ibarət qrupdur.

46. **Bayt** - Səkkiz bitdən ibarət qrupdur.

47. **Verilənlərin sıxılması** - Daha az yaddaş sahəsi və ya ötürmə tutumu tələb etməsi üçün faylın ölçüsünün azaldılmasıdır.

48. **İtkili sıxılma** - İlkin verilənlərin bir hissəsinin həmişəlik silinməsi ilə faylın ölçüsünün azaldılması üsuludur; nəticədə ilkin verilənlər tam bərpa oluna bilmir.

49. **İtkisiz sıxılma** - İlkin verilənlərin dəqiq bərpasına imkan verən fayl ölçüsünün azaldılması üsuludur.

50. **Təkrar uzunluğuna görə kodlaşdırma (RLE)** - Qiymətin ardıcıl təkrarlarını qiymət və sayla əvəz edən itkisiz üsuldur.

### Əsas müddəalar və imtahan məşqləri

51. **İkilik yaddaş vahidləri** - Tədris proqramındakı hesablamalar üçün 1000 deyil, 1024-dən istifadə edin. Bitləri bayta çevirmək üçün 8-ə bölün. Baytları KiB-yə çevirmək üçün 1024-ə bölün və daha böyük vahidlər üçün təkrarlayın.

    | Vahid | Ekvivalent |
    | --- | --- |
    | 1 KiB | 1024 bayt |
    | 1 MiB | 1024 KiB |
    | 1 GiB | 1024 MiB |
    | 1 TiB | 1024 GiB |
    | 1 PiB | 1024 TiB |
    | 1 EiB | 1024 PiB |

52. **Sıxılmamış təsvir faylının ölçüsü** - Piksellərlə olan ölçüləri rəng dərinliyinə vurun. Sualda verilməyibsə, metaverilənləri nəzərə almayın. Misal: 400 × 300 × 8 = 960 000 bit = 120 000 bayt = 117.1875 KiB.

    > **Təsvirin bit sayı = en × hündürlük × rəng dərinliyi**  
    > Təsvir faylının bitlə ölçüsü = üfüqi piksel sayı × şaquli piksel sayı × hər pikselə düşən bit sayı.

53. **Sıxılmamış səs faylının ölçüsü** - Diskretləşdirmə tezliyini nümunənin bit dərinliyinə və saniyə ilə müddətə, verilibsə kanalların sayına vurun. Misal: 8000 nümunə/s × 8 bit × 10 s = 640 000 bit (mono səs üçün 80 000 bayt).

    > **Səsin bit sayı = diskretləşdirmə tezliyi × nümunənin bit dərinliyi × saniyələr × kanallar**  
    > Faylın bitlə ölçüsü = saniyədə nümunə sayı × hər nümunədə bit sayı × saniyə ilə zaman × kanalların sayı.

54. **Verilənlərin sıxılmasının üstünlükləri**

    | Üstünlük | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Yaddaş** | Fayllar daha az yaddaş sahəsi tələb edir. |
    | **Buraxılış qabiliyyəti** | Daha az verilən ötürülməlidir. |
    | **Ötürmə müddəti** | Eyni verilən ötürmə sürətində kiçik fayllar daha tez ötürülür. |

55. **İtkili sıxılma nümunələri** - İtkili sıxılma təsvirin ayırdetmə qabiliyyətini və ya rəng dərinliyini, yaxud səsin diskretləşdirmə tezliyini və ya nümunənin bit dərinliyini azalda bilər. Müəyyən keyfiyyət itkisi qəbul ediləndə istifadə edin; təkrar sıxılma keyfiyyəti daha da azalda bilər.

56. **İtkisiz sıxılma nümunələri** - Mətn və proqramlar üçün itkisiz sıxılmadan istifadə edin, çünki hər bir simvol düzgün bərpa edilməlidir. Təkrar uzunluğuna görə kodlaşdırma ardıcıl təkrarlanan qiymətləri qiymət və sayla əvəz edir; qiymətlər nadir hallarda təkrarlanırsa, fayl ölçüsünü artıra bilər.

    ![Say və qiymət cütlərinin açıq göstərildiyi RLE nümunəsinin həlli.](cs_diagrams/rle.png)
    *Say və qiymət cütlərinin açıq göstərildiyi RLE nümunəsinin həlli.*

57. **Təkrar uzunluğuna görə kodlaşdırmanın işi** - Ardıcıl təkrarlanan qiymətləri müəyyən edin, hər təkrar qrupunun uzunluğunu sayın və hər sayı qiyməti ilə birlikdə saxlayın. Sıxılma açılarkən hər qiyməti göstərilən sayda təkrarlayın. İlkin ardıcıllıq dəqiq bərpa oluna bildiyi üçün bu üsul itkisizdir.

# Mövzu 2. Verilənlərin ötürülməsi

## Alt mövzu 2.1 Verilənlərin ötürülməsi növləri və üsulları

### Təriflər

1. **Paket** - Şəbəkə ilə ötürülməsi üçün daha böyük məlumatın hissələrə bölünməsi nəticəsində yaranan kiçik verilən vahididir.

2. **Başlıq** - Paketin mənbə ünvanı, təyinat ünvanı və sıra nömrəsi kimi idarəetmə məlumatlarını daşıyan hissəsidir.

3. **Faydalı yük** - Paketin daşıdığı məlumatın həqiqi hissəsidir.

4. **Sonluq** - Paketin xətaların aşkarlanması üçün məlumatı və son işarəsini ehtiva edə bilən son hissəsidir.

5. **Paket kommutasiyası** - Məlumatın müstəqil şəkildə yönləndirilən və təyinat yerində yenidən birləşdirilən paketlərə bölündüyü ötürmə üsuludur.

6. **Ardıcıl ötürmə** - Bitlərin bir ötürmə kanalı ilə bir-birinin ardınca göndərilməsidir.

7. **Paralel ötürmə** - Bir neçə bitin bir neçə kanal vasitəsilə eyni zamanda göndərilməsidir.

8. **Simpleks** - Yalnız bir istiqamətdə ötürmədir.

9. **Yarım dupleks** - Hər iki istiqamətdə, amma konkret anda yalnız bir istiqamətdə ötürmədir.

10. **Tam dupleks** - Hər iki istiqamətdə eyni zamanda ötürmədir.

11. **Universal ardıcıl şin (USB)** - Periferik qurğuları qoşmaq və verilənləri ardıcıl ötürmək üçün standart interfeysdir; elektrik enerjisi də verə bilər.

### Əsas müddəalar və imtahan məşqləri

12. **Paket sahələri və marşrutlaşdırma** - Məlumat hər birində başlıq, faydalı yük və sonluq olan paketlərə bölünür. Başlıqda mənbə/təyinat ünvanları və sıra nömrəsi; sonluqda xətaları yoxlamaq üçün məlumat olur. Marşrutlaşdırıcılar səmərəli yolları seçir və paketləri yönləndirir. Qəbuledici sıra nömrələrinə görə onları yenidən sıralayır və çatışmayan və ya zədələnmiş paketləri təkrar tələb edir.

    ![Başlığı, faydalı yükü və sonluğu göstərən paket quruluşu.](cs_diagrams/packet.png)
    *Başlığı, faydalı yükü və sonluğu göstərən paket quruluşu.*

    ![Marşrutlaşdırıcılardan keçən paketlərin müxtəlif yolları, sıra xaricində çatması və yenidən birləşdirilməsi.](cs_diagrams/routing.png)
    *Marşrutlaşdırıcılardan keçən paketlərin müxtəlif yolları, sıra xaricində çatması və yenidən birləşdirilməsi.*

13. **Ardıcıl və paralel ötürmənin müqayisəsi** - Ardıcıl ötürmə bitləri bir kanal üzrə bir-birinin ardınca göndərir, zaman uyğunsuzluğunu və kanallararası maneəni azaldır və daha uzun məsafələrdə ötürməni əlverişli edir. Paralel ötürmə bir neçə biti ayrı kanallarla eyni zamanda göndərir; zaman fərqlərinə və maneələrə daha həssasdır. Adətən qısa məsafələrdə istifadə olunur.

    ![Bir ardıcıl kanalın dörd paralel kanalla müqayisəsi.](cs_diagrams/serial_parallel.png)
    *Bir ardıcıl kanalın dörd paralel kanalla müqayisəsi.*

14. **İstiqamətə görə ötürmə üsulları** - Simpleks yayım kimi birtərəfli ötürmədir. Yarım dupleks basıb danışılan radio rabitəsində olduğu kimi hər iki istiqamətə imkan verir, lakin bir anda yalnız bir istiqamətə. Tam dupleks telefon zəngində olduğu kimi eyni vaxtda ikitərəfli ötürməyə imkan verir.

    ![Oxlar birtərəfli, növbəli ikitərəfli və eynivaxtlı ikitərəfli rabitəni göstərir.](cs_diagrams/duplex.png)
    *Oxlar birtərəfli, növbəli ikitərəfli və eynivaxtlı ikitərəfli rabitəni göstərir.*

15. **USB-nin üstünlükləri və çatışmazlıqları**

    | Cəhət | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Üstünlük — standart bağlantı** | Uyğun qurğular asanlıqla qoşulur. |
    | **Üstünlük — qoş və istifadə et** | Qurğular avtomatik aşkarlana və konfiqurasiya oluna bilər. |
    | **Üstünlük — elektrik enerjisi** | Periferik qurğulara enerji verə bilər. |
    | **Çatışmazlıq — uyğunluq** | Fərqli konnektorlar üçün adapterlər lazım ola bilər. |
    | **Çatışmazlıq — kabel və sürət məhdudiyyətləri** | Uzunluq, sürət və güc versiyadan asılıdır; qurğular buraxılış qabiliyyətini paylaşa bilər. |

## Alt mövzu 2.2 Xətaların aşkarlanması üsulları

### Təriflər

16. **Ötürmə xətası** - Ötürmə zamanı, məsələn, maneələr səbəbindən verilənlərin dəyişdirilməsi, itirilməsi və ya əlavə edilməsidir.

17. **Paritet biti** - Verilən vahidində 1-lərin sayının razılaşdırıldığı kimi tək və ya cüt olmasını təmin edən əlavə bitdir.

18. **Paritet bloku** - Xətalı biti aşkarlamaq və bəzən yerini müəyyən etmək üçün istifadə olunan sətir və sütun paritet qiymətlərinə malik verilənlər blokudur.

19. **Nəzarət cəmi** - Verilənlərdən hesablanan, onlarla birlikdə ötürülən və fərqləri aşkarlamaq üçün qəbuledicidə yenidən hesablanan qiymətdir.

20. **Əks-səda yoxlaması** - Qəbuledicinin alınmış verilənləri ilkin verilənlərlə müqayisə üçün göndəriciyə qaytardığı xəta aşkarlama üsuludur.

21. **Nəzarət rəqəmi** - Kodun düzgün daxil edilib-edilmədiyini yoxlamaq üçün kodun digər rəqəmlərindən hesablanan rəqəmdir.

22. **Avtomatik təkrar sorğu (ARQ)** - Verilənlərin qəbulu təsdiqlənmədikdə təsdiq bildirişlərindən və gözləmə müddətindən istifadə edərək təkrar ötürməni tələb edən və ya başladan xətaya nəzarət üsuludur.

### Əsas müddəalar və imtahan məşqləri

23. **Paritetin hesablanması** - 1-ləri sayın və ümumi sayın razılaşdırıldığı kimi tək və ya cüt olması üçün paritet bitini təyin edin. 1011001 üçün cüt paritet 0, tək paritet isə 1 tələb edir. Qəbuledici 1-ləri yenidən sayır; paritetin yanlış olması xətanı göstərir.

24. **Paritetin məhdudiyyəti** - Tək paritet biti tək sayda dəyişmiş bitləri aşkarlayır, lakin cüt sayda dəyişmiş bitləri aşkar etməyə bilər. Paritet bloku sətirləri və sütunları yoxlayır; xətalı sətir və sütunun kəsişməsi tək xətalı bitin yerini müəyyən edə bilər.

    ![Cüt paritet bloku və tək bit xətasının yeri.](cs_diagrams/parity.png)
    *Cüt paritet bloku və tək bit xətasının yeri.*

25. **Nəzarət cəmi prosesi** - Göndərici nəzarət cəmini hesablayır və verilənlərlə birlikdə ötürür. Qəbuledici eyni üsulla nəzarət cəmini yenidən hesablayıb iki qiyməti müqayisə edir. Fərq xətanı göstərir və təkrar ötürməyə səbəb ola bilər; uyğunluq verilənlərin xətasız olmasına zəmanət vermir.

    ![Göndərici və qəbuledicinin nəzarət cəmlərinin müqayisəsi.](cs_diagrams/checksum.png)
    *Göndərici və qəbuledicinin nəzarət cəmlərinin müqayisəsi.*

26. **Əks-səda yoxlaması prosesi** - Qəbuledici alınmış verilənləri göndəriciyə qaytarır və göndərici onları ilkin verilənlərlə müqayisə edir. Fərqləndikdə verilənlər təkrar göndərilir. Geri ötürmə əlavə vaxt tələb edir və özündə də xəta ola bilər.

27. **Nəzarət rəqəmi prosesi** - Sistem razılaşdırılmış alqoritmdən istifadə edərək digər rəqəmlər əsasında nəzarət rəqəmini hesablayır və daxil edilmiş nəzarət rəqəmi ilə müqayisə edir. Uyğunsuzluq kodun rədd edilməsinə səbəb olur. Nümunələr ISBN və ştrixkodlardır; bəzi xətalar aşkarlanmaya bilər.

28. **ARQ prosesi** - Qəbuledici hər verilənlər blokunu yoxlayır və uğurlu qəbulu təsdiqləyir. Xəta mənfi təsdiq bildirişinə səbəb olur; bu bildiriş alındıqda və ya təsdiq üçün gözləmə müddəti bitdikdə göndərici bloku yenidən göndərir. Qəbul təsdiqlənənə və ya təkrar cəhd həddinə çatana qədər təkrarlanır.

    ![Mənfi təsdiq bildirişi, təkrar ötürmə və alternativ gözləmə müddətinin bitməsini göstərən ardıcıllıq diaqramı.](cs_diagrams/arq.png)
    *Mənfi təsdiq bildirişi, təkrar ötürmə və alternativ gözləmə müddətinin bitməsini göstərən ardıcıllıq diaqramı.*

## Alt mövzu 2.3 Şifrələmə

### Təriflər

29. **Şifrələmə** - İcazəsiz şəxslərin verilənləri anlamasının qarşısını almaq üçün şifrələmə alqoritmi və açardan istifadə edərək oxunaqlı verilənləri oxunmaz formaya çevirməkdir.

30. **Açıq mətn** - Şifrələmədən əvvəlki ilkin oxunaqlı məlumatdır.

31. **Şifrlənmiş mətn** - İlkin verilənlərin oxunmaz şifrlənmiş təsviridir.

32. **Şifrənin açılması** - Şifrlənmiş mətndən oxunaqlı verilənləri bərpa etmək üçün uyğun açar və alqoritmdən istifadə etməkdir.

33. **Simmetrik şifrələmə** - Verilənləri şifrələmək və şifrəsini açmaq üçün eyni məxfi açarın istifadə olunduğu şifrələmədir.

34. **Asimmetrik şifrələmə** - Riyazi əlaqəli açıq və məxfi açar cütündən istifadə edən şifrələmədir; məxfiliyi təmin etmək üçün alıcının açıq açarı şifrələyir, alıcının məxfi açarı şifri açır.

### Əsas müddəalar və imtahan məşqləri

35. **Niyə şifrələmək lazımdır?** - Şifrələmə saxlanılan və ötürülən verilənləri müvafiq şifri açma açarı olmayan şəxslər üçün oxunmaz etməklə qoruyur. Verilənlərin ələ keçirilməsinə, silinməsinə və ya ötürmə xətalarına mane olmur.

    ![Hər iki səlahiyyətli tərəf eyni məxfi açardan istifadə edir.](cs_diagrams/symmetric.png)
    *Hər iki səlahiyyətli tərəf eyni məxfi açardan istifadə edir.*

    ![Alıcının açıq açarı şifrələyir, uyğun məxfi açar şifri açır.](cs_diagrams/asymmetric.png)
    *Alıcının açıq açarı şifrələyir, uyğun məxfi açar şifri açır.*

36. **Müqayisə** - Simmetrik şifrələmə ortaq bir məxfi açardan istifadə edir və böyük həcmli verilənlər üçün adətən daha sürətlidir; açar təhlükəsiz şəkildə ötürülməlidir. Asimmetrik şifrələmə açar cütündən istifadə edir, buna görə məxfi açarı paylaşmaq tələb olunmur, lakin daha çox hesablama tələb edir.

# Mövzu 3. Aparat təminatı

## Alt mövzu 3.1 Kompüter arxitekturası

### Təriflər

1. **Aparat təminatı** - Kompüter sisteminin fiziki komponentləri.

2. **Mərkəzi prosessor (CPU)** - Proqram təlimatlarını yaddaşdan götürən, deşifrə edən, icra edən və verilənləri emal edən komponent.

3. **Mikroprosessor** - Bir çip üzərində inteqral sxem şəklində qurulmuş CPU.

4. **Fon Neyman arxitekturası** - Verilənlərin və təlimatların eyni əsas yaddaşda saxlandığı, yaddaşda saxlanılan proqramlı kompüter arxitekturası.

5. **Hesab-məntiq qurğusu (ALU)** - CPU-nun hesablamaları və məntiqi əməliyyatları yerinə yetirən hissəsi.

6. **İdarəetmə qurğusu (CU)** - CPU-nun təlimatları deşifrə edən və onların icrasını əlaqələndirmək üçün idarəetmə siqnalları göndərən hissəsi.

7. **Proqram sayğacı (PC)** - Yaddaşdan götürüləcək növbəti təlimatın yaddaş ünvanını saxlayan registr.

8. **Yaddaş ünvan registri (MAR)** - Müraciət olunan yaddaş xanasının ünvanını saxlayan registr.

9. **Yaddaş verilənləri registri (MDR)** - Əsas yaddaşa və ya əsas yaddaşdan ötürülən verilənləri və ya təlimatları müvəqqəti saxlayan registr.

10. **Cari təlimat registri (CIR)** - Hazırda deşifrə və ya icra edilən təlimatı saxlayan registr.

11. **Akkumulyator (ACC)** - Hesab və məntiq əməliyyatlarının aralıq və ya yekun nəticələrini saxlayan registr.

12. **Ünvan şini** - Yaddaş ünvanlarını CPU-dan yaddaşa və ya digər ünvanlanan komponentlərə ötürən siqnal xətləri toplusu.

13. **Verilənlər şini** - CPU, yaddaş və digər komponentlər arasında verilənləri və təlimatları adətən hər iki istiqamətdə ötürən siqnal xətləri toplusu.

14. **İdarəetmə şini** - Oxuma və yazma sorğuları kimi idarəetmə və zamanlama siqnallarını komponentlər arasında ötürən siqnal xətləri toplusu.

15. **Götürmə–deşifrə–icra dövrü (FDE)** - CPU-nun təlimatı yaddaşdan götürdüyü, onun mənasını müəyyən etdiyi və yerinə yetirdiyi təkrarlanan proses.

16. **Nüvə** - CPU daxilində təlimatları icra edə bilən müstəqil emal qurğusu.

17. **Takt tezliyi** - CPU əməliyyatlarını sinxronlaşdıran, herslə ölçülən saniyədəki takt impulslarının sayı.

18. **Keş yaddaş** - CPU daxilində və ya yaxınlığında tez-tez, yaxud son istifadə olunmuş verilənləri və təlimatları saxlayan kiçik, çox sürətli yaddaş.

19. **Təlimatlar toplusu** - Müəyyən CPU-nun icra edə bildiyi maşın kodu əmrlərinin toplusu.

20. **Gömülü sistem** - Bir və ya bir neçə xüsusi funksiyanı yerinə yetirmək üçün daha böyük qurğuya quraşdırılmış kompüter sistemi.

### Əsas müddəalar və imtahan məşqləri

21. **Fon Neyman arxitekturasının iş prinsipi (6 ballıq imtahan tipli cavab)** - Həm verilənlər, həm də təlimatlar eyni əsas yaddaşda yerləşir. PC növbəti təlimatın ünvanını saxlayır və bu ünvan MAR-a köçürülür. Ünvan şini həmin ünvanı RAM-a ötürür, CU isə idarəetmə şini vasitəsilə oxuma siqnalı göndərir. RAM təlimatı verilənlər şini vasitəsilə MDR-ə qaytarır, oradan CIR-ə köçürülür. PC-nin qiyməti artırılır. CU təlimatlar toplusundan istifadə edərək təlimatı deşifrə edir və icrasını idarə edir. Lazım gələrsə, ALU əməliyyatı yerinə yetirir və nəticəni ACC-də saxlayır. Dövr təkrarlanır.

    ![Şinlərin düzgün istiqamətləri və registrlərin adları ilə Fon Neyman arxitekturası.](cs_diagrams/cpu.png)
    *Şinlərin düzgün istiqamətləri və registrlərin adları ilə Fon Neyman arxitekturası.*

22. **Götürmə mərhələsi** - PC-dəki ünvan MAR-a köçürülür və ünvan şini ilə göndərilir. CU idarəetmə şini vasitəsilə yaddaşdan oxuma sorğusu göndərir. Təlimat verilənlər şini vasitəsilə MDR-ə ötürülür, sonra CIR-ə köçürülür. PC-nin qiyməti növbəti təlimata uyğun artırılır.

23. **Deşifrə mərhələsi** - CU tələb olunan əməliyyatı və operandları müəyyən etmək üçün prosessorun təlimatlar toplusundan istifadə edərək CIR-in məzmununu deşifrə edir.

24. **İcra mərhələsi** - CU təlimatı yerinə yetirmək üçün siqnallar göndərir. Lazım gələrsə, ALU hesab və ya məntiq əməliyyatı yerinə yetirir, nəticə isə akkumulyatorda və ya yaddaşda saxlanılır. Keçid əmri PC-ni dəyişə bilər. Dövr təkrarlanır.

    ![Götürmə ardıcıllığı, deşifrə və icra; PC-nin artırılması ayrıca göstərilib.](cs_diagrams/fde.png)
    *Götürmə ardıcıllığı, deşifrə və icra; PC-nin artırılması ayrıca göstərilib.*

25. **CPU məhsuldarlığına təsir edən amillər**

    | Amil | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Nüvələrin sayı** | Daha çox nüvə daha çox təlimatın və ya tapşırığın eyni vaxtda emal edilməsinə imkan verir. |
    | **Takt tezliyi** | Saniyədə daha çox takt dövrü adətən saniyədə daha çox emal əməliyyatına imkan verir. |
    | **Keş yaddaşın həcmi** | Tez-tez istifadə edilən daha çox təlimat və verilən sürətli yaddaşda saxlanıla bilər, bu isə RAM-a müraciətlərin sayını azaldır. |

26. **Gömülü sistemlərin xüsusiyyətləri**

    | Xüsusiyyət | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Xüsusi məqsəd** | Müəyyən və ya məhdud funksiyanı yerinə yetirir. |
    | **Xüsusi aparat təminatı** | Daha böyük qurğuya quraşdırılır; adətən mikroprosessordan və daxili proqram təminatından istifadə edir. |
    | **Məhdud çeviklik** | Funksiyasını dəyişmək ümumi təyinatlı kompüterlə müqayisədə daha çətindir. |
    | **Nümunələr** | Paltaryuyan maşının, svetoforun və ya mikrodalğalı sobanın idarəedicisi. |

## Alt mövzu 3.2 Daxiletmə və çıxış qurğuları

### Təriflər

27. **Daxiletmə qurğusu** - Verilənləri və ya idarəetmə siqnallarını kompüter sisteminə daxil etmək üçün istifadə edilən aparat təminatı.

28. **Çıxış qurğusu** - Emal edilmiş nəticələri təqdim edən və ya fiziki hərəkət yaradan aparat təminatı.

29. **Sensor** - Ətraf mühitin fiziki xassəsini ölçən və ölçmə nəticəsini kompüter sisteminə göndərən daxiletmə qurğusu.

30. **İcra mexanizmi** - İdarəetmə siqnalını fiziki hərəkətə və ya əmələ çevirən çıxış qurğusu.

31. **Analoq-rəqəm çeviricisi (ADC)** - Analoq siqnalı emal üçün rəqəmsal təsvirə çevirən qurğu.

32. **Rəqəm-analoq çeviricisi (DAC)** - Çıxış qurğusu tələb etdikdə rəqəmsal qiymətləri analoq siqnala çevirən qurğu.

### Əsas müddəalar və imtahan məşqləri

33. **Daxiletmə qurğuları — müəyyənləşdirmə, iş prinsipi və istifadə** - Qurğunu müəyyən et və əldə edilən verilənləri sualdakı məqsədlə əlaqələndir.

    | Daxiletmə qurğusu | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Ştrix-kod skaneri** | Ştrix-kodu işıqlandırır. Tünd zolaqlar daha çox işıq udur, açıq boşluqlar isə daha çox işıq əks etdirir; fotoelektrik sensor nümunəni aşkar edib rəqəmsal verilənlərə çevirir. Prosessor məhsulun identifikatorunu deşifrə edir. |
    | **QR kod skaneri** | Kamera ikiölçülü nümunəni çəkir. Proqram təminatı istiqamətləndirmə nişanlarını tapır, qara və ağ modulları deşifrə edir və URL kimi kodlanmış məlumatı əldə edir. |
    | **Rəqəmsal kamera** | İşıq linzadan keçərək təsvir sensoruna (CCD və ya CMOS) düşür. Hər piksel işıq qəbul edir; siqnal rəqəmsal verilənlərə çevrilir və təsvir kimi saxlanılır. |
    | **Klaviatura** | Düymənin basılması elektrik dövrəsini qapayır və ya dəyişir. Klaviaturanın idarəedicisi emal üçün düyməni müəyyən edən kodu göndərir. |

34. **Daxiletmə qurğuları — səs, göstərici və skanetmə**

    | Daxiletmə qurğusu | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Mikrofon** | Səs membranı rəqs etdirərək analoq elektrik siqnalı yaradır. ADC onu rəqəmsal səs nümunələrinə çevirir. |
    | **Optik siçan** | LED və ya lazer səthi işıqlandırır; sensor ardıcıl təsvirlər çəkir. Prosessor mövqe dəyişikliklərini müəyyən edir və göstəricini hərəkət etdirir. |
    | **2D skaner** | İşıq sənəd boyunca hərəkət edir. Linzalar və güzgülər əks olunan işığı sensorlara yönəldir; əldə edilən təsvir rəqəmsallaşdırılır və 2D fayl kimi saxlanılır. |
    | **3D skaner** | Lazer və ya işıq obyekti müxtəlif mövqelərdən skan edir. Obyektin həndəsi ölçmələri rəqəmsal 3D modelə çevrilir. |

35. **Ştrix-kod və QR kodun xüsusiyyətləri**

    | Xüsusiyyət | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Verilənlər tutumu** | QR kod verilənləri iki ölçüdə saxlayır və daha çox məlumat tuta bilir; adi ştrix-kod birölçülü nümunədən istifadə edir. |
    | **İstiqamət** | QR kodun istiqamətləndirmə nişanları müxtəlif bucaqlardan oxumağa imkan verir; ənənəvi ştrix-kod skanerlərində zolaqlar skan istiqamətinə uyğun yerləşməlidir. |
    | **Xətalara davamlılıq** | QR kodlarda xətaların düzəldilməsi üçün məlumat ola bilər və qismən zədələndikdə də oxuna bilər. |
    | **Mal ehtiyatlarının idarə edilməsi** | Skan edilmiş məhsul identifikatoru verilənlər bazasından onun qeydini əldə edir, anbardakı miqdarı azaldır, əvvəlcədən müəyyən edilmiş təkrar sifariş həddi ilə müqayisə edir və lazım gəldikdə sifariş və ya xəbərdarlıq yaradır. |

36. **Sensor ekranların iş prinsipi** - Rezistiv ekranlarda boşluqla ayrılmış iki keçirici təbəqə var. Təzyiq təbəqələri birləşdirir, dövrəni qapayır və idarəedici toxunma koordinatlarını hesablayır. Tutumlu ekranlar elektrik sahəsi yaradır; keçirici barmaq yükü/elektrik tutumunu dəyişir və sensorlar toxunma yerini müəyyən edir. İnfraqırmızı ekranların kənarlarında şüalandırıcılar və qəbuledicilər var; barmaq şəbəkədəki şüaları kəsir və kəsilən şüalar onun koordinatlarını müəyyən edir.

    ![Rezistiv, tutumlu və infraqırmızı toxunma aşkarlamasının kəsikdə təsviri.](cs_diagrams/touchscreens.png)
    *Rezistiv, tutumlu və infraqırmızı toxunma aşkarlamasının kəsikdə təsviri.*

37. **Sensor ekranların xüsusiyyətləri, üstünlükləri və çatışmazlıqları**

    | Texnologiya | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Rezistiv** | Ucuzdur; əlcək və ya stilusla işləyir. Aşına və cızıla bilər, parlaq işıqda daha zəif görünür və adətən eyni vaxtda bir neçə toxunuşu dəstəkləmir. |
    | **Tutumlu** | Sürətli reaksiya, davamlı səth, yaxşı görünmə və çoxnöqtəli toxunma; adi izolyasiyaedici əlcəklər toxunmanın aşkarlanmasına mane ola bilər. |
    | **İnfraqırmızı** | Barmaq, əlcək və ya stilusla işləyir və çoxnöqtəli toxunmanı dəstəkləyə bilər; çirk şüaların qarşısını kəsə bilər və texnologiya bahalı ola bilər. |
    | **Sensor ekranın istifadəsi** | Bir qurğuda həm daxiletmə, həm də çıxış. Ayrı klaviatura və siçan lazım deyil; yer məhdud olduqda və ya seçimlər menyuya əsaslandıqda faydalıdır. |

38. **Çıxış qurğuları — printerlər və icra mexanizmləri**

    | Çıxış qurğusu | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Şırnaqlı printer** | Kağızı diyircəklər irəli çəkərkən çap başlığı onun üzərində hərəkət edir. Ucluqlar kiçik mürəkkəb damcıları püskürdür. Tələb olunan rəngləri yaratmaq üçün rəngli mürəkkəblər birləşdirilir. |
    | **Lazer printeri** | Lazer fırlanan barabanda elektrostatik təsvir yaradır. Toner yüklənmiş nümunəyə yapışır, kağıza ötürülür və qızdırılan diyircəklərlə daimi bərkidilir. |
    | **3D printer** | Təbəqələrə bölünmüş rəqəmsal modeldən fiziki obyekt yaradır. Obyekt tamamlanana qədər material təbəqə-təbəqə yerləşdirilir və ya bərkidilir. |
    | **İcra mexanizmi** | Elektrik idarəetmə siqnalını qəbul edir və fiziki dəyişiklik yaradır, məsələn, mühərrik klapanı açır və ya rele qızdırıcını işə salır. |

39. **Çıxış qurğuları — ekranlar, proyektorlar və səs**

    | Çıxış qurğusu | İmtahan üçün vacib məqam |
    | --- | --- |
    | **LCD ekran** | Arxa işıq piksel şəklində yerləşdirilmiş maye kristallardan keçir. Gərginlik onların istiqamətini və RGB rəng süzgəclərindən keçən işığın miqdarını dəyişir. |
    | **LED ekran** | İşıqsaçan diodlar və ya LED işıqlandırmalı piksellər təsviri yaradır. Qırmızı, yaşıl və mavinin müxtəlif intensivliklərdə birləşdirilməsi fərqli rənglər yaradır. |
    | **LCD proyektor** | Ağ işıq qırmızı, yaşıl və mavi şüalara ayrılır, LCD panellər vasitəsilə modulyasiya edilir, yenidən birləşdirilir və linza ilə ekrana fokuslanır. |
    | **DLP proyektor** | Kiçik güzgülər matrisi işığın yayılma istiqamətinə doğru və ya ondan kənara əyilir. Hər güzgü bir pikseli idarə edir; rəng RGB işığı və ya rəng çarxı ilə yaradılır və linzadan proyeksiya edilir. |
    | **Səsucaldan** | Elektrik siqnalı membranı rəqs etdirərək səs dalğaları yaradır. Analoq siqnal lazım olduqda DAC-dan istifadə olunur. |

40. **Şırnaqlı printerin iş prinsipi** - İstilik qabarcıqlı çap başlığı mürəkkəbi qabarcıq əmələ gələnə qədər qızdırır və ucluqdan damcı çıxarır; qabarcıq yox olur və kamera yenidən dolur. Pyezoelektrik çap başlığında gərginlik kristalın formasını dəyişir və damcını püskürdən təzyiq yaradır. Kağız keçidlər arasında irəliləyir.

41. **Lazer printerinin iş prinsipi** - Kompüter çap verilənlərini printerin buferinə göndərir. Fırlanan baraban elektriklə yüklənir; lazer təsvirin nümunəsinə uyğun olaraq yükü dəyişir. Toner müvafiq sahələrə cəzb olunur, kağıza ötürülür və qızdırılan bərkitmə qurğusu ilə sabitlənir. Baraban növbəti səhifə üçün təmizlənir.

42. **Printer və ekran növlərinin üstünlükləri və çatışmazlıqları**

    | Qurğu | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Şırnaqlı** | Keyfiyyətli rəngli təsvirlər və aşağı ilkin qiymət; adətən böyük tirajlarda yavaşdır və bir səhifəyə düşən mürəkkəb xərci yüksək ola bilər. |
    | **Lazer** | Böyük həcmdə sürətli çap, yüksək keyfiyyətli mətn və böyük tirajlarda bir səhifəyə daha az xərc; alış qiyməti daha yüksəkdir və isinmə vaxtı tələb olunur. |
    | **LED ekran** | Aşağı enerji sərfiyyatı, parlaq rənglər, nazik konstruksiya və uzun xidmət müddəti. |
    | **LCD ekran** | Nazikdir, az istilik yaradır və az enerji sərf edir; arxa işıqlandırma və rəng süzgəcləri tələb olunur. |

43. **Sensorlar — ətraf mühit ölçmələri** - Uyğun sensor seç, onun ölçdüyü kəmiyyəti adlandır və ölçmələrin necə istifadə olunduğunu izah et.

    | Sensor | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Temperatur** | Temperaturu ölçür; qızdırma və ya soyutmanı işə salmaq üçün hədəf temperaturla müqayisə edilir. |
    | **İşıq** | İşıq intensivliyini ölçür; qaranlıqda işıqlandırmanı yandırır, işıq kifayət qədər olduqda söndürür. |
    | **Havanın rütubəti** | Havadakı su buxarını ölçür; ventilyasiyanı və ya nəmləndirməni tənzimləyir. |
    | **Nəmlik** | Torpaq kimi materialdakı su miqdarını ölçür; torpaq həddindən artıq qurudursa suvarmanı aktivləşdirir. |
    | **pH** | Turşuluğu və ya qələviliyi ölçür; məhlulun tələb olunan pH aralığından kənarda olduğunu müəyyən edir. |
    | **Qaz** | Qazın mövcudluğunu və ya qatılığını ölçür; qatılıq müəyyən həddi aşarsa xəbərdarlıq verilir. |
    | **Akustik** | Səs səviyyəsini ölçür; həddi aşan səs-küyü aşkarlayır. |

44. **Sensorlar — hərəkət, mövqe və maye/qaz ölçmələri**

    | Sensor | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Akselerometr** | Təcili və hərəkət dəyişikliklərini ölçür; qurğunun istiqamətini və ya hərəkətini aşkarlayır. |
    | **İnfraqırmızı** | İnfraqırmızı şüalanmanı aşkarlayır; nəzarət olunan sahəyə daxil olan insanı və ya obyekti müəyyən edə bilər. |
    | **Yaxınlıq** | Obyektin yaxın olub-olmadığını və ya məsafəsini aşkarlayır; avtomatik qapıları və ya dayanacaq sistemlərini idarə etməyə kömək edir. |
    | **Maqnit sahəsi** | Maqnit sahəsinin intensivliyini ölçür və ya maqniti aşkarlayır; qapının mövqeyini müəyyən edir. |
    | **Təzyiq** | Təzyiqi və ya vahid sahəyə düşən qüvvəni ölçür; təkərdəki və ya döşək üzərindəki təzyiq dəyişikliklərini aşkarlayır. |
    | **Səviyyə** | Mayenin və ya digər materialın hündürlüyünü ölçür; hədəf səviyyəsinə çatdıqda doldurmanı dayandırır. |
    | **Axın** | Mayenin və ya qazın axın sürətini ölçür; tələb olunan aralıqdan yuxarı və ya aşağı axını aşkarlayır. |

45. **Monitorinq və idarəetmə arasındakı fərq** - Monitorinqdə sensorlar şəraiti ölçür; lazım olduqda ADC ölçmələri rəqəmsallaşdırır, prosessor onları qeyd edir, göstərir və ya xəbərdarlıq göndərir. İdarəetmə sistemi həmçinin ölçmələri əvvəlcədən müəyyən edilmiş qiymətlərlə müqayisə edir və mühiti dəyişmək üçün icra mexanizmlərinə siqnallar göndərir. Təkrar ölçmələr əks əlaqəni təmin edir.

## Alt mövzu 3.3 Verilənlərin saxlanması

### Təriflər

46. **İlkin yaddaş** - CPU-nun birbaşa müraciət edə bildiyi yaddaş; RAM və ROM daxildir.

47. **RAM** - Hazırda istifadə olunan proqram və verilənləri saxlayan, enerjidən asılı, oxuma-yazma imkanlı ilkin yaddaş.

48. **ROM** - Elektrik enerjisi kəsildikdə daxili proqram təminatı kimi təlimatları saxlayan və adi istifadə zamanı dəyişdirilməyən, enerjidən asılı olmayan ilkin yaddaş.

49. **Enerjidən asılı yaddaş** - Elektrik enerjisi kəsildikdə məzmununu itirən yaddaş.

50. **Enerjidən asılı olmayan yaddaş** - Elektrik enerjisi olmadan məzmununu saxlayan yaddaş.

51. **İkinci dərəcəli yaddaş** - Verilənləri və proqramları uzun müddət saxlamaq üçün enerjidən asılı olmayan yaddaş; CPU ona əsas yaddaş kimi birbaşa müraciət etmir.

52. **Maqnit yaddaşı** - Maqnit daşıyıcısının sahələrini maqnitləşdirərək ikilik verilənləri qeyd edən, enerjidən asılı olmayan yaddaş.

53. **Optik yaddaş** - Çökəklik və düz sahə və ya ekvivalent optik işarələr şəklində kodlanmış verilənləri oxumaq və ya yazmaq üçün lazerlərdən istifadə edən, enerjidən asılı olmayan yaddaş.

54. **Bərk cisimli yaddaş** - Hərəkətli mexaniki hissələri olmayan, silisium çiplərindəki fləş yaddaş xanalarından istifadə edən, enerjidən asılı olmayan elektron yaddaş.

55. **Virtual yaddaş** - Fiziki əsas yaddaş kifayət etmədikdə RAM-ın genişləndirilməsi kimi istifadə olunan ikinci dərəcəli yaddaş sahəsi.

56. **Bulud yaddaşı** - İstifadəçilərin şəbəkə, adətən internet vasitəsilə müraciət etdiyi verilənləri saxlayan uzaq serverlər toplusu.

### Əsas müddəalar və imtahan məşqləri

57. **RAM, ROM və ikinci dərəcəli yaddaşın zəruriliyi** - RAM CPU-nun istifadə etdiyi təlimatları, əməliyyat sistemi komponentlərini və verilənləri saxlayır, emal zamanı onlara sürətli müraciət imkanı yaradır. ROM elektrik enerjisi kəsildikdə kompüteri işə salmaq üçün lazım olan daxili proqram təminatını və ya yükləmə təlimatlarını saxlayır. İkinci dərəcəli yaddaş proqram təminatını və istifadəçi fayllarını daimi saxlayır ki, hər işəsalmada onları yenidən daxil etmək və ya quraşdırmaq lazım olmasın.

    ![Yaddaş iyerarxiyası: registrlər, keş yaddaş, RAM, ROM və daimi yaddaş.](cs_diagrams/memory.png)
    *Yaddaş iyerarxiyası: registrlər, keş yaddaş, RAM, ROM və daimi yaddaş.*

58. **İlkin və ikinci dərəcəli yaddaşın xüsusiyyətləri**

    | Xüsusiyyət | İlkin yaddaş (RAM və ROM) | İkinci dərəcəli yaddaş |
    | --- | --- | --- |
    | **CPU-nun müraciəti** | CPU birbaşa müraciət edir. | Verilənlər CPU tərəfindən emaldan əvvəl əsas yaddaşa ötürülür. |
    | **Məqsəd** | RAM cari verilənləri/təlimatları, ROM işəsalma kodunu saxlayır. | Proqramları və istifadəçi fayllarını uzun müddət saxlayır. |
    | **Enerjidən asılılıq** | RAM enerjidən asılı, ROM isə enerjidən asılı olmayan yaddaşdır. | Enerjidən asılı deyil. |
    | **Müraciət və tutum** | Adətən daha sürətli və daha kiçik tutumludur. | Adətən daha yavaş və daha böyük tutumludur. |
    | **Nümunələr** | RAM, ROM. | HDD, SSD, optik disklər, USB yaddaş qurğuları, SD kartlar. |

59. **RAM və ROM-un xüsusiyyətləri**

    | Xüsusiyyət | RAM | ROM |
    | --- | --- | --- |
    | **Enerjidən asılılıq** | Enerji olmadıqda verilənləri itirir. | Enerji olmadıqda verilənləri saxlayır. |
    | **Oxuma/yazma** | Normal iş zamanı oxunur və yazılır. | Adətən iş zamanı yalnız oxunur. |
    | **Funksiya** | İşləyən proqramlar və emal olunan verilənlər. | Daxili proqram təminatı, BIOS və ya işəsalma təlimatları. |
    | **Tutum** | Adətən daha böyükdür. | Adətən daha kiçikdir. |

60. **Maqnit yaddaşının iş prinsipi — HDD** - Disk maqnit materialı ilə örtülmüş, konsentrik cığırlara və sektorlara bölünmüş fırlanan lövhələrdən ibarətdir. Mühərrik lövhələri fırladır, oxuma-yazma qolu isə başlığını tələb olunan cığır üzərində yerləşdirir. Elektromaqnit ikilik verilənləri qeyd etmək üçün kiçik sahələrin maqnit istiqamətini dəyişir. Oxuma başlığı sahələrin maqnit vəziyyətini aşkarlayır və ikilik qiymətləri ifadə edən elektrik siqnallarına çevirir.

    ![HDD lövhəsi: cığır, sektor, fırlanma oxu və oxuma-yazma başlığı.](cs_diagrams/hdd.png)
    *HDD lövhəsi: cığır, sektor, fırlanma oxu və oxuma-yazma başlığı.*

61. **Maqnit yaddaşının xüsusiyyətləri**

    | Xüsusiyyət | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Enerjidən asılı deyil** | Enerji olmadan məlumatı saxlayır. |
    | **Hərəkətli hissələr** | Lövhələr, mühərrik və oxuma-yazma qolu hərəkət edir; zərbə mexanizmi zədələyə bilər. |
    | **Tutum və xərc** | Hər GB üçün nisbətən aşağı qiymətə böyük tutum; böyük fayllar və serverlər üçün faydalıdır. |
    | **Müraciət sürəti** | Axtarış və fırlanma gecikmələri müraciəti SSD-dən daha yavaş edir. |
    | **Enerji, səs-küy və istilik** | Mühərrik enerji sərf edir, səs-küy və istilik yaradır. |
    | **Yazma dözümlülüyü** | Adətən tez-tez yenidən yazmaq üçün uyğundur; faktiki istifadə müddəti modeldən və iş yükündən asılıdır. |
    | **Nümunələr** | HDD və maqnit lenti (lentdə ardıcıl müraciət mümkündür). |

62. **Optik yaddaşın iş prinsipi — oxuma və yazma** - Lazer spiral cığır üzərində fokuslanarkən optik disk fırlanır. Verilənlər əks etdirici qeyd təbəqəsində çökəkliklər və düz sahələr və ya yazıla bilən daşıyıcıda ekvivalent işarələr kimi kodlanır. Sensor əks olunan işığın dəyişikliklərini aşkarlayır; elektron sxemlər onları ikilik verilənlərə deşifrə edir. Yazıla bilən diskə yazmaq üçün daha yüksək güclü lazer qeyd təbəqəsini dəyişir, sonradan aşkarlana biləcək işarələr yaradır. Buna diskin yazılması deyilir.

    ![Optik oxuma başlığı, çökəklik və düz sahə, əks olunan işıqla təsvir.](cs_diagrams/optical.png)
    *Optik oxuma başlığı, çökəklik və düz sahə, əks olunan işıqla təsvir.*

63. **Optik yaddaşın xüsusiyyətləri**

    | Xüsusiyyət | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Enerjidən asılı deyil** | Elektrik enerjisi olmadan verilənləri saxlayır. |
    | **Mexanizm** | Lazer çökəkliklər və düz sahələr və ya ekvivalent işarələri olan əks etdirici təbəqəni oxuyur və ya ona yazır. |
    | **Hərəkətli hissələr** | Disk qurğusu diski fırladır və optik oxuma başlığını hərəkət etdirir. |
    | **Daşınma rahatlığı** | Çıxarıla bilən daşıyıcıdır; faylların paylanması və ya arxivləşdirilməsi üçün faydalıdır. |
    | **Xərc və tutum** | Disklər ucuzdur, lakin tipik HDD və SSD-lərdən daha kiçik tutumludur. |
    | **Məhdudiyyətlər** | Müraciət daha yavaşdır, uyğun disk qurğusu tələb edir və cızıqlara həssasdır. |
    | **Formatlar** | CD, DVD və Blu-ray; ROM variantları yalnız oxunur, R variantlarına yazmaq, RW/RE variantlarına yenidən yazmaq mümkündür. |

64. **CD, DVD və Blu-ray arasındakı fərqlər**

    | Xüsusiyyət | CD | DVD | Blu-ray |
    | --- | --- | --- | --- |
    | **Lazer** | Yaxın infraqırmızı, təxminən 780 nm | Qırmızı, təxminən 650 nm | Mavi-bənövşəyi, təxminən 405 nm |
    | **Adi tutum** | 700 MB | 4.7 GB tək təbəqəli; 8.5 GB iki təbəqəli | 25 GB tək təbəqəli; 50 GB iki təbəqəli |
    | **Cığır və qeyd sıxlığı** | Ən geniş aralıq; ən aşağı sıxlıq. | CD-dən daha yaxın cığırlar və kiçik işarələr; daha yüksək sıxlıq. | Ən kiçik işarələr və ən sıx cığır aralığı; ən yüksək sıxlıq. |
    | **Tətbiqlər** | Musiqi və kiçik fayllar. | Video və daha böyük fayllar. | Yüksək ayırdetməli video və daha böyük arxivlər. |

    ![Optik qeyd sıxlığının və lazer dalğa uzunluğunun müqayisəsi (sxematik, miqyasa uyğun deyil).](cs_diagrams/optical_compare.png)
    *Optik qeyd sıxlığının və lazer dalğa uzunluğunun müqayisəsi (sxematik, miqyasa uyğun deyil).*

65. **DVD və Blu-ray disklərinin daha çox verilən saxlamasının səbəbi** - Daha qısa dalğa uzunluqlu lazer daha kiçik işarələrə fokuslana bilər. İşarələr və spiral cığırlar bir-birinə daha yaxın yerləşdirilə bilər, nəticədə diskin eyni sahəsində saxlanılan bitlərin sayı artır. Bir neçə qeyd təbəqəsi tutumu daha da artıra bilər.

66. **DVD-nin SD kartla müqayisəsi** - DVD optik yaddaşdır, disk qurğusunda fırlanır və lazerdən istifadə edir. SD kart tranzistorlara malik, hərəkətli hissələri olmayan bərk cisimli fləş yaddaşdır; daha kiçikdir, adətən müraciət sürəti daha yüksəkdir və daha böyük tutumlarda mövcuddur. Hər ikisi enerji olmadan verilənləri saxlayır.

67. **Bərk cisimli yaddaşın iş prinsipi — fləş yaddaş** - Fləş yaddaş verilənləri tranzistor əsaslı yaddaş xanaları şəbəkəsini ehtiva edən silisium çiplərdə elektron şəkildə saxlayır. NAND və ya NOR fləş texnologiyasından istifadə edilir. Üzən qapılı xanada idarəetmə qapısına tətbiq edilən gərginlik elektronların izolyasiya olunmuş üzən qapıya daxil olmasına və ya ondan çıxmasına imkan verir. Saxlanılan yük tranzistorun qoşulma davranışını dəyişir. Oxuma zamanı sxem həmin vəziyyəti müəyyən edir və ikilik verilənlər kimi şərh edir. Enerji kəsildikdə yük qapıda qalır, buna görə yaddaş enerjidən asılı deyil.

    ![Üzən qapılı fləş yaddaş xanası: idarəetmə qapısı, izolyasiya təbəqələri, yükün saxlanması və kanal.](cs_diagrams/flash.png)
    *Üzən qapılı fləş yaddaş xanası: idarəetmə qapısı, izolyasiya təbəqələri, yükün saxlanması və kanal.*

68. **Fləş yaddaşın proqramlaşdırılması, oxunması və silinməsi** - Verilənlər elektronları üzən qapıda saxlayan tətbiq edilmiş gərginliyin köməyi ilə silisium çiplərinə yazılır. Tipik birsəviyyəli NAND xanasında proqramlaşdırma məntiqi 1-i 0-a çevirir; silmə saxlanılan elektronları uzaqlaşdıraraq 1-i bərpa edir. Oxuma gərginliyi saxlanılan yükü uzaqlaşdırmadan tranzistorun keçirib-keçirmədiyini hiss edir. Fləş elektriklə silinə və proqramlaşdırıla bilən yalnızoxunan yaddaşın (EEPROM) bir növüdür; NAND adətən səhifələrlə yazılır və bloklarla silinir.

    ![Birsəviyyəli fləş xana: silinmiş və proqramlaşdırılmış yük vəziyyətləri, oxuma əməliyyatı.](cs_diagrams/flash_states.png)
    *Birsəviyyəli fləş xana: silinmiş və proqramlaşdırılmış yük vəziyyətləri, oxuma əməliyyatı.*

69. **NAND və NOR fləş yaddaş — əsas xüsusiyyətlər** - NAND yüksək yaddaş sıxlığı əldə etmək üçün yaddaş xanalarını ardıcıl birləşdirir; adətən SSD-lərdə, SD kartlarda və USB yaddaş qurğularında istifadə olunur. NOR rahat ixtiyari oxuma müraciəti üçün xanaları paralel birləşdirir və adətən daxili proqram təminatında istifadə olunur. Hər ikisi tranzistorların yük vəziyyətlərindən istifadə edərək məlumat saxlayır və saxlamaq üçün enerjiyə ehtiyac duymur.

70. **Bərk cisimli yaddaşın xüsusiyyətləri**

    | Xüsusiyyət | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Texnologiya** | Silisium fləş çiplərində NAND və ya NOR məntiqi düzülüşlərindən istifadə edən tranzistor xanaları yerləşir. |
    | **Enerjidən asılı deyil** | Saxlanılmış elektrik yükü enerji söndürüldükdə də verilənləri saxlayır. |
    | **Hərəkətli hissələri yoxdur** | Fırlanan disk və ya hərəkətli başlıq olmadığı üçün yaddaş daha səssiz və zərbəyə daha davamlıdır. |
    | **Sürət** | Mexaniki axtarış və ya fırlanmanın başlanması gecikmələri olmadan sürətli, o cümlədən ixtiyari müraciət. |
    | **Ölçü və enerji** | Yığcam, yüngül, adətən daha az enerji sərf edir və daha az istilik yaradır. |
    | **Məhdudiyyətlər** | Adətən hər GB üçün HDD-dən daha bahalıdır; fləş xanaların proqramlaşdırma/silmə dövrlərinin sayı məhduddur. |
    | **Nümunələr** | SSD, SD yaddaş kartı, USB fləş yaddaş qurğusu. |

71. **İmtahan situasiyası üçün yaddaşın seçilməsi** - SSD və ya SD kart yığcam, enerjiyə qənaət edən və hərəkətə davamlı olduğundan daşına bilən avadanlıq üçün uyğundur. HDD yaddaşı böyük, aşağı xərcli stasionar arxivlər üçün uyğundur. Uyğun disk qurğusu mövcud olduqda optik disklər aşağı xərcli, çıxarıla bilən daşıyıcı vasitəsilə paylama üçün uyğundur. Həmişə bir xüsusiyyət göstər və onun situasiyaya niyə uyğun olduğunu izah et.

72. **İkinci dərəcəli yaddaş texnologiyalarının üstünlükləri və çatışmazlıqları**

    | Texnologiya | İmtahan üçün vacib məqam |
    | --- | --- |
    | **HDD** | Böyük tutum və hər GB üçün aşağı xərc; zərbəyə həssasdır və adətən SSD-dən daha yavaşdır. |
    | **SSD** | Sürətli müraciət, səssiz, zərbəyə davamlı; hər GB üçün daha yüksək xərc və məhdud yazma dözümlülüyü. |
    | **Optik** | Daşına bilən və paylama üçün faydalıdır; daha kiçik tutum və uyğun disk qurğusu tələb edir. |

73. **Virtual yaddaş prosesi** - RAM dolduqda əməliyyat sistemi ikinci dərəcəli yaddaşın bir sahəsini virtual yaddaş kimi ayırır. Daha az lazım olan səhifələr RAM-dan ora köçürülür, yeni səhifələr üçün yer açılır. Köçürülmüş səhifə lazım olduqda yenidən RAM-a yüklənir, bəzən başqa səhifəni əvəz edir. Yavaş ikinci dərəcəli yaddaşla tez-tez ötürmələr məhsuldarlığı azaldır.

    ![RAM və ikinci dərəcəli yaddaş arasında səhifələrin mübadiləsi.](cs_diagrams/virtual_memory.png)
    *RAM və ikinci dərəcəli yaddaş arasında səhifələrin mübadiləsi.*

74. **Bulud yaddaşının üstünlükləri və çatışmazlıqları**

    | Aspekt | İmtahan üçün vacib məqam |
    | --- | --- |
    | **Üstünlük — uzaqdan müraciət** | İnternetə qoşulmuş icazəli qurğulardan fayllara müraciət etmək mümkündür. |
    | **Üstünlük — əməkdaşlıq** | İstifadəçilər faylları paylaşa və redaktə edə bilirlər. |
    | **Üstünlük — genişlənmə imkanı** | Yerli aparat təminatı almadan tutumu artırmaq mümkündür. |
    | **Üstünlük — texniki xidmət** | Provayder ehtiyat nüsxələrini, aparat təminatını və texniki xidməti idarə edə bilər; əlavə yerli yaddaş avadanlığına və ya sahəyə ehtiyac yoxdur. |
    | **Çatışmazlıq — bağlantı** | Müraciət internetin və provayderin əlçatanlığından asılıdır. |
    | **Çatışmazlıq — xərc** | Abunə ödənişləri tələb oluna bilər. |
    | **Çatışmazlıq — sürət** | Şəbəkə gecikməsi fayllara müraciəti yavaşlada bilər. |
    | **Çatışmazlıq — məxfilik** | Üçüncü tərəfdə saxlama birbaşa nəzarəti azaldır və təhlükəsizlik riskləri yarada bilər. |

    ![Yerli yaddaşın şəbəkə vasitəsilə müraciət edilən uzaq yaddaş serverləri ilə müqayisəsi.](cs_diagrams/cloud.png)
    *Yerli yaddaşın şəbəkə vasitəsilə müraciət edilən uzaq yaddaş serverləri ilə müqayisəsi.*

## Alt mövzu 3.4 Şəbəkə aparat təminatı

### Təriflər

75. **Şəbəkə interfeys kartı (NIC)** - Qurğuya şəbəkə vasitəsilə verilənləri göndərmək və qəbul etmək imkanı verən aparat təminatı.

76. **MAC ünvanı** - Şəbəkə interfeysinə təyin edilən və adətən onaltılıq say sistemində yazılan aparat səviyyəli identifikator.

77. **IP ünvanı** - Qurğunu müəyyən etmək və paketlərin marşrutlaşdırılmasını təmin etmək üçün onun şəbəkə interfeysinə təyin olunan məntiqi ünvan.

78. **Statik IP ünvanı** - Qəsdən dəyişdirilənə qədər sabit qalan IP ünvanı.

79. **Dinamik IP ünvanı** - Şəbəkə tərəfindən təyin edilən və zamanla dəyişə bilən IP ünvanı.

80. **Marşrutlayıcı** - Təyinat IP ünvanlarını yoxlayan və paketləri şəbəkələr arasında təyinat nöqtələrinə doğru yönləndirən şəbəkə qurğusu.

### Əsas müddəalar və imtahan məşqləri

81. **MAC ünvanının quruluşu** - Tipik 48 bitlik MAC ünvanı hərəsində iki rəqəm olan altı qrupda 12 onaltılıq rəqəmdən ibarətdir; adətən 24 bitlik istehsalçı identifikatoruna və 24 bitlik qurğu/interfeys identifikatoruna bölünür. MAC ünvanları normalda istehsal zamanı təyin edilir; bəzi sistemlər onları təsadüfiləşdirir və ya dəyişdirir.

82. **IPv4 və IPv6** - IPv4 32 bitdən ibarətdir və dörd onluq oktet (0–255) kimi ifadə edilir; IPv6 128 bitdən ibarətdir, adətən sıfırların ixtisarı mümkün olan səkkiz onaltılıq qrupla göstərilir. IPv6 daha çox ünvanı dəstəkləyir.

    ![Bit uzunluqları göstərilmiş MAC, IPv4 və IPv6 nümunələri.](cs_diagrams/addresses.png)
    *Bit uzunluqları göstərilmiş MAC, IPv4 və IPv6 nümunələri.*

83. **Marşrutlayıcının vəzifələri** - Marşrutlayıcı şəbəkələri birləşdirir, hər paketin başlığından təyinat IP ünvanını yoxlayır, marşrutlaşdırma cədvəli ilə səmərəli marşrut seçir və paketi təyinat nöqtəsinə doğru yönləndirir. O, DHCP-dən istifadə etməklə yerli IP ünvanlarını da təyin edə bilər.

# Mövzu 4. Proqram təminatı

## Alt mövzu 4.1 Proqram təminatının növləri və kəsilmələr

### Təriflər

1. **Proqram təminatı** - Kompüterə tapşırıqları yerinə yetirməyə imkan verən proqramlar və əlaqəli təlimatlardır.

2. **Sistem proqram təminatı** - Kompüterin aparat təminatını idarə edən və digər proqramların işləməsi üçün lazım olan xidmətləri təmin edən proqram təminatıdır.

3. **Tətbiqi proqram təminatı** - İstifadəçi üçün mətn emalı və ya veb-səhifələrə baxış kimi tapşırıqları yerinə yetirən proqram təminatıdır.

4. **Xidməti proqram təminatı** - Ehtiyat nüsxələmə, sıxlaşdırma və ya zərərli proqramlardan mühafizə kimi texniki xidmət və idarəetmə tapşırıqlarını yerinə yetirən sistem proqram təminatıdır.

5. **Əməliyyat sistemi (OS)** - Aparat və proqram təminatı resurslarını idarə edən, istifadəçi interfeysini təmin edən və tətbiqlərin çalışmasına imkan verən sistem proqram təminatıdır.

6. **Qurğu drayveri** - Əməliyyat sisteminə müəyyən periferik qurğu və ya aparat təminatı ilə əlaqə saxlamağa və onu idarə etməyə imkan verən proqram təminatıdır.

7. **Mikroproqram təminatı** - Enerjidən asılı olmayan yaddaşda saxlanılan və aparat təminatı üçün aşağı səviyyəli idarəetmə və ya işə salma təlimatlarını təmin edən proqram təminatıdır.

8. **İlkin yükləyici** - Aparat təminatını işə hazırlayan və əməliyyat sisteminin yüklənməsini başlayan mikroproqram kodudur.

9. **Kəsilmə** - Aparat və ya proqram təminatının prosessordan diqqət tələb edən siqnalıdır; prosessor hadisəni emal etmək üçün cari tapşırığını müvəqqəti dayandıra bilər.

10. **Kəsilməyə xidmət altproqramı (ISR)** - Tələb olunan əməliyyatları yerinə yetirmək üçün kəsilməyə cavab olaraq icra edilən altproqramdır.

### Əsas müddəalar və imtahan məşqi

11. **Sistem və tətbiqi proqramların nümunələri** - Əməliyyat sistemləri, drayverlər, xidməti proqramlar və translyatorlar kompüterin işləməsini dəstəkləyir; mətn prosessorları, elektron cədvəllər, brauzerlər və verilənlər bazası tətbiqləri istifadəçi tapşırıqlarını yerinə yetirir.

12. **Əməliyyat sisteminin funksiyaları**

    | Funksiya | İmtahan üçün əsas məqam |
    | --- | --- |
    | **Faylların idarə edilməsi** | Faylları və qovluqları təşkil edir. |
    | **Yaddaşın idarə edilməsi** | RAM yaddaşını ayırır və virtual yaddaşı idarə edir. |
    | **Çoxtapşırıqlılıq** | Prosessor vaxtını proseslər arasında bölüşdürür. |
    | **Periferik qurğuların idarə edilməsi** | Qurğuları drayverlər vasitəsilə idarə edir. |
    | **İstifadəçi interfeysi** | İstifadəçi ilə sistem arasında qarşılıqlı əlaqəni təmin edir. |
    | **Təhlükəsizlik** | Hesabları və giriş icazələrini idarə edir. |
    | **Kəsilmələrin emalı** | Kəsilmələri prioritetə uyğun emal edir. |
    | **Tətbiq platforması** | Tətbiqi proqramlar üçün xidmətlər təmin edir. |

13. **İnterfeyslər** - GUI menyular, nişanlar və pəncərələr kimi qrafik elementlərdən istifadə edir; CLI yazılı əmrləri qəbul edir. Bunlar əməliyyat sisteminin ayrı-ayrı növləri deyil, interfeys növləridir.

14. **İşə salınma səviyyələri** - İşə salınma zamanı mikroproqram təminatı aparat təminatını işə hazırlayır və əməliyyat sistemini ikinci dərəcəli yaddaşdan RAM-a yükləyir. Əməliyyat sistemi resursları idarə edir və tətbiqləri icra edir.

    ![Aparat təminatı, mikroproqram təminatı, əməliyyat sistemi və tətbiq səviyyələri arasındakı əlaqə.](cs_diagrams/boot.png)
    *Aparat təminatı, mikroproqram təminatı, əməliyyat sistemi və tətbiq səviyyələri arasındakı əlaqə.*

15. **Kəsilmə nümunələri** - Aparat təminatı: düymənin basılması, siçanın hərəkəti və ya xarici qurğunun siqnalı. Proqram təminatı: sıfıra bölmə və ya yaddaşa müraciət ziddiyyəti. Kəsilmələrin emalı davamlı sorğulama olmadan vaxtında hadisələrə xidmət göstərməyə imkan verir.

16. **Kəsilmə prosesi** - Cari təlimat tamamlandıqdan sonra CPU gözləyən kəsilmələri və onların prioritetlərini yoxlayır. PC daxil olmaqla cari registrlərin məzmununu saxlayır, uyğun kəsilməyə xidmət altproqramını icra edir, saxlanmış vəziyyəti bərpa edir və kəsilmiş proqramın icrasına davam edir. Aşağı prioritetli kəsilmələr gözləyə bilər.

    ![Kəsilmənin emalı üzrə qərar və ardıcıllıq, normal emala qayıdış.](cs_diagrams/interrupt.png)
    *Kəsilmənin emalı üzrə qərar və ardıcıllıq, normal emala qayıdış.*

## Alt mövzu 4.2 Proqramlaşdırma dilləri, translyatorlar və inteqrasiya olunmuş proqramlaşdırma mühitləri

### Təriflər

17. **Yüksək səviyyəli dil** - Müəyyən prosessorun aparat təminatından nisbətən asılı olmayan, insanın anlaya bildiyi abstraksiyalar və əmrlərdən istifadə edən proqramlaşdırma dilidir.

18. **Aşağı səviyyəli dil** - Assembler dili və ya maşın kodu kimi CPU-nun əmrlər sisteminə yaxın olan dildir.

19. **Maşın kodu** - Müəyyən prosessorun birbaşa icra edə bildiyi ikilik təlimatlardır.

20. **Assembler dili** - Maşın koduna sıx uyğun gələn mnemonik təlimatlardan istifadə edən aşağı səviyyəli dildir.

21. **Assembler** - Assembler dilində yazılan proqramları maşın koduna çevirən translyatordur.

22. **Kompilyator** - Bütün yüksək səviyyəli proqramı icradan əvvəl çevirən, kompilyasiya uğurlu olduqda icra olunan çevrilmiş kod yaradan translyatordur.

23. **İnterpretator** - Proqramı icra zamanı əmrlər üzrə bir-bir çevirən və icra edən translyatordur.

24. **İnteqrasiya olunmuş proqramlaşdırma mühiti (IDE)** - Proqramların yazılması, çevrilməsi, icrası, sınaqdan keçirilməsi və sazlanması üçün inteqrasiya olunmuş alətlər verən proqram tətbiqidir.

### Əsas müddəalar və imtahan məşqi

25. **Yüksək və aşağı səviyyəli dillərin üstünlükləri və çatışmazlıqları**

    | Dil | İmtahan üçün əsas məqam |
    | --- | --- |
    | **Yüksək səviyyəli — üstünlüklər** | Oxumaq, yazmaq, sazlamaq və texniki xidmət göstərmək daha asandır; başqa platformalara köçürülməsi daha asandır. |
    | **Yüksək səviyyəli — çatışmazlıqlar** | Çevrilmə tələb olunur; aparat təminatı üzərində birbaşa idarəetmə daha məhduddur. |
    | **Aşağı səviyyəli — üstünlüklər** | Aparat təminatının birbaşa idarə edilməsi və arxitekturaya uyğun optimallaşdırma. |
    | **Aşağı səviyyəli — çatışmazlıqlar** | Yazmaq və texniki xidmət göstərmək daha çətindir; prosessordan asılıdır. Assembler dili assembler tələb edir. |

26. **Kompilyator və interpretatorların xüsusiyyətləri**

    | Translyator | İmtahan üçün əsas məqam |
    | --- | --- |
    | **Kompilyator** | Bütün proqramı icradan əvvəl çevirir; çevrilmə xətalarını bildirir və uğurlu olduqda icra olunan kod yaradır. Həmin kod yenidən çevrilmədən icra oluna bilər. |
    | **İnterpretator** | Hər dəfə bir əmri çevirir və icra edir; xəta yarandıqda dayanır. Hər icra üçün mənbə kodu və interpretator tələb edir; proqramlaşdırma və sınaq zamanı faydalıdır. |

    ![Bütün proqramın kompilyasiyası ilə əmrlərin bir-bir interpretasiya edilməsinin müqayisəsi.](cs_diagrams/translators.png)
    *Bütün proqramın kompilyasiyası ilə əmrlərin bir-bir interpretasiya edilməsinin müqayisəsi.*

27. **Kompilyator və ya interpretatorun seçilməsi** - Kompilyator hər dəfə mənbə əmrlərini çevirmədən təkrar icra edilə bilən kod yaradır; kompilyasiya xətalarını icradan əvvəl bildirir. İnterpretator proqramlaşdırma üçün faydalıdır, çünki qarşılaşdığı xətada dayanır və proqramçıya kodu düzəldərək yenidən sınaqdan keçirməyə imkan verir.

28. **İnteqrasiya olunmuş proqramlaşdırma mühitinin xüsusiyyətləri**

    | Funksiya | İmtahan üçün əsas məqam |
    | --- | --- |
    | **Kod redaktoru** | Mənbə kodunu daxil etməyə və redaktə etməyə imkan verir. |
    | **Avtomatik tamamlama** | Əmrləri və identifikatorları təklif edir. |
    | **Avtomatik düzəliş** | Tanınan xətaları düzəldir. |
    | **Kodun formatlaşdırılması** | Mənbə kodunu formatlaşdırır və rənglərlə fərqləndirir. |
    | **Translyator** | Mənbə kodunu çevirir. |
    | **İcra mühiti** | Proqramı icra edir. |
    | **Xəta diaqnostikası** | Xətaları aşkar edir. |
    | **Sazlayıcı** | Dayanma nöqtələrini, addım-addım icranı və dəyişənlərə baxışı dəstəkləyir. |

# Mövzu 5. İnternet və onun tətbiqi

## Alt mövzu 5.1 İnternet və Ümumdünya Hörümçək Toru

### Təriflər

1. **İnternet** - Rabitə infrastrukturunu təmin edən, bir-birinə qoşulmuş kompüter şəbəkələrindən ibarət qlobal şəbəkədir.

2. **Ümumdünya Hörümçək Toru (WWW)** - İnternet vasitəsilə daxil olunan, bir-birilə əlaqələndirilmiş veb-saytların və veb-səhifələrin toplusudur.

3. **URL** - Onlayn resursu müəyyən edən mətn ünvanıdır; protokol, domen adı və fayl yolu və ya adını ehtiva edə bilər.

4. **Domen adı** - İnternet domenini və əlaqəli şəbəkə resurslarını müəyyən edən, insanın oxuya bildiyi addır.

5. **Domen adları serveri (DNS)** - Domen adlarına uyğun IP ünvanlarını müəyyən edən domen adları sisteminin serveridir.

6. **HTTP** - Veb-brauzer ilə veb-server arasında veb-resursların sorğulanması və ötürülməsi üçün istifadə olunan protokoldur.

7. **HTTPS** - Ötürülmə zamanı verilənləri qorumaq məqsədilə təhlükəsiz protokol vasitəsilə şifrələmə və serverin autentifikasiyası ilə qorunan HTTP-dir.

8. **Veb-brauzer** - Veb-resursları əldə edən və veb-səhifələri göstərmək üçün HTML-i təsvirə çevirən tətbiqi proqram təminatıdır.

9. **Veb-server** - Sorğulara cavab olaraq veb-resursları saxlayan və ya təqdim edən kompüter və ya server proqram təminatıdır.

10. **HTML** - Veb-səhifələrin strukturunu və məzmununu təsvir etmək üçün istifadə olunan nişanlama dilidir.

11. **Kuki faylı** - Veb-sayt adından brauzerdə saxlanılan və sonrakı uyğun sorğularla geri göndərilən kiçik həcmli veriləndir.

12. **Sessiya kukisi** - Adətən brauzerin sessiyası bitdikdə silinən kuki faylıdır.

13. **Daimi kuki faylı** - Müddəti bitənə və ya silinənə qədər brauzer sessiyaları arasında saxlanılan kuki faylıdır.

### Əsas müddəalar və imtahan məşqi

14. **URL-in hissələri** - Nümunə: https://example.org/notes/index.html. https protokol, example.org domen adı, /notes/index.html isə resursun yoludur.

    ![URL-in protokola, domenə və resursun yoluna bölünməsi.](cs_diagrams/url.png)
    *URL-in protokola, domenə və resursun yoluna bölünməsi.*

15. **Veb-səhifənin əldə edilməsi** - Brauzer URL-dən domen adını çıxarır. DNS uyğun IP ünvanını axtarır və lazım gəldikdə digər DNS serverlərinə sorğu göndərir. Ünvan brauzerə qaytarılır və brauzer veb-serverdən səhifəni sorğulayır. HTML və əlaqəli resurslar geri göndərilir və brauzer tərəfindən ekranda göstərilir.

    ![Brauzer, DNS və veb-server arasında sorğu və cavab ardıcıllığı.](cs_diagrams/dns.png)
    *Brauzer, DNS və veb-server arasında sorğu və cavab ardıcıllığı.*

16. **Təhlükəsiz veb-mübadilə** - HTTPS verilənlər ötürülməsini şifrələmə vasitəsilə qoruyur. Brauzer serverin rəqəmsal sertifikatını yoxlayır, təhlükəsiz bağlantı yaradır və sorğu və cavabları şifrələyir. Sertifikat serveri müəyyən edir, lakin bütün məzmunun təhlükəsizliyinə zəmanət vermir.

17. **Veb-brauzerin xüsusiyyətləri**

    | Funksiya | İmtahan üçün əsas məqam |
    | --- | --- |
    | **Göstərilmə** | HTML-i şərh edir və veb-səhifələri göstərir. |
    | **Naviqasiya** | Ünvan sətrini və geri/irəli idarəetmə düymələrini təmin edir. |
    | **Əlfəcinlər və tarixçə** | Seçilmiş səhifələri və əvvəllər ziyarət olunmuş saytları saxlayır. |
    | **Vərəqlər** | Eyni vaxtda bir neçə səhifənin açıq olmasına imkan verir. |
    | **Kuki faylları** | Kuki fayllarını saxlayır və idarə edir. |

18. **Kuki fayllarının tətbiqi**

    | Funksiya | İmtahan üçün əsas məqam |
    | --- | --- |
    | **Alış-veriş səbəti** | İstifadəçinin seçdiyi məhsulları yadda saxlayır. |
    | **Seçimlər** | Parametrləri və seçimləri yadda saxlayır. |
    | **Sessiya** | Hesaba giriş sessiyasını nişan vasitəsilə müəyyən edir. |
    | **Fəaliyyət** | İnternetdə baxış fəaliyyətini izləyə bilər. |

## Alt mövzu 5.2 Rəqəmsal valyuta

### Təriflər

19. **Rəqəmsal valyuta** - Fiziki əskinas və ya sikkələr deyil, elektron formada mövcud olan valyutadır.

20. **Blokçeyn** - Əlaqələndirilmiş, vaxt möhürlü yazılar və ya bloklardan təşkil edilmiş rəqəmsal uçot jurnalıdır; əvvəlki təsdiqlənmiş yazıların aşkarlanmadan asanlıqla dəyişdirilməsinin qarşısını almaq üçün nəzərdə tutulur.

### Əsas müddəalar və imtahan məşqi

21. **Uçot jurnalı anlayışı** - Əməliyyat təfərrüatları və vaxt möhürü ilə uçot jurnalında qeyd olunur; yazılar əvvəlki bloklarla əlaqələndirilən bloklarda qruplaşdırılır. Əvvəlki blokun dəyişdirilməsi əlaqələri pozur və aşkar oluna bilər. Ortaq uçot jurnalı rəqəmsal valyuta köçürmələrinin tarixçəsini saxlaya bilər. Bu, imtahana aid anlayışdır, valyutanın əldə edilməsi və ya istifadəsi üzrə təlimat deyil.

    ![Əlaqələndirilmiş üç uçot bloku və dəyişdirilmiş yazının əlaqəni necə pozması.](cs_diagrams/blockchain.png)
    *Əlaqələndirilmiş üç uçot bloku və dəyişdirilmiş yazının əlaqəni necə pozması.*

## Alt mövzu 5.3 Kibertəhlükəsizlik

### Təriflər

22. **Kibertəhlükəsizlik** - Kompüter sistemlərini, şəbəkələri və verilənləri icazəsiz girişdən, zədələnmədən və işin pozulmasından qorumaq üçün istifadə olunan tədbirlərdir.

23. **Kobud qüvvə hücumu** - Mümkün autentifikasiya məlumatlarını təkrar-təkrar təxmin etməklə icazəsiz giriş əldə etmək cəhdidir.

24. **Verilənlərin ələ keçirilməsi** - Verilənlərin ötürülməsi zamanı icazəsiz tutulmasıdır.

25. **Paylanmış xidmətdən imtina hücumu (DDoS)** - Çoxsaylı qurğudan göndərilən sorğuların xidməti həddindən artıq yükləyərək qanuni istifadəçilərin ona girişinə mane olduğu hücumdur.

26. **İcazəsiz müdaxilə** - Kompüter sisteminə, şəbəkəyə və ya verilənlərə icazəsiz giriş əldə edilməsidir.

27. **Zərərli proqram təminatı** - Sistemləri və verilənləri zədələmək, onların işini pozmaq və ya onlara icazəsiz giriş əldə etmək məqsədi daşıyan proqram təminatıdır.

28. **Virus** - Daşıyıcı fayla və ya proqrama birləşən və yoluxmuş daşıyıcı icra edildikdə özünü çoxaldan zərərli proqramdır.

29. **Kompüter qurdu** - Özünü çoxaldan və daşıyıcı fayla birləşmədən şəbəkələrdə yayıla bilən zərərli proqramdır.

30. **Troya atı** - İstifadəçiləri aldadaraq özünü icra etdirmək üçün qanuni proqram kimi görünən zərərli proqramdır.

31. **Casus proqram** - Fəaliyyətləri gizlicə izləyən və ya icazəsiz məlumat toplayan zərərli proqramdır.

32. **Reklam proqramı** - Arzuolunmaz reklamları göstərən, bəzən arzuolunmaz izləmə də həyata keçirən proqram təminatıdır.

33. **Fidyə tələb edən proqram** - Verilənlərə və ya sistemlərə girişi məhdudlaşdıran və girişin bərpası üçün ödəniş tələb edən zərərli proqramdır.

34. **Farminq** - İstifadəçinin müraciət etmək istədiyi qanuni veb-saytdan onun niyyəti xaricində saxta veb-sayta yönləndirilməsidir.

35. **Fişinq** - İstifadəçiləri aldadaraq məlumat açıqlamağa və ya zərərli əməl etməyə vadar etmək üçün etibarlı mənbə kimi görünən dələduzluq xarakterli ünsiyyətdir.

36. **Sosial mühəndislik** - İnsanları təhlükəsizliyi pozan məlumatları açıqlamağa və ya hərəkətləri etməyə sövq etmək üçün manipulyasiya etmək və ya aldatmaqdır.

37. **Şəbəkələrarası ekran** - Təhlükəsizlik qaydalarına əsasən daxil olan və xaricə çıxan şəbəkə trafikini izləyən və süzgəcdən keçirən aparat və ya proqram təminatıdır.

38. **Proksi-server** - Müştərilər adından şəbəkə sorğularını qəbul edən, trafiki süzgəcdən keçirə və ya daxili şəbəkə ünvanlarını gizlədə bilən vasitəçidir.

39. **Zərərli proqramlardan mühafizə vasitəsi** - Zərərli proqramları aşkarlayan, bloklayan, karantinə alan və ya silən proqram təminatıdır.

40. **Autentifikasiya** - Giriş icazəsi verilməzdən əvvəl istifadəçinin və ya qurğunun bildirdiyi kimliyin yoxlanılmasıdır.

41. **Giriş səviyyəsi** - İstifadəçiyə verilən, onun hansı verilənlərə və ya əməliyyatlara giriş hüququnun olduğunu müəyyən edən icazələrdir.

### Əsas müddəalar və imtahan məşqi

42. **Təhlükələrin tanınması və mühafizə** - Hər bir təhlükənin məqsədini, təsirini və müvafiq müdafiə tədbirini öyrənin, hücum təlimatlarını deyil. Zərərli əməlin nəticəsi məxfiliyin, bütövlüyün və ya əlçatanlığın itirilməsidir.

    | Təhlükə | Təsir | Uyğun mühafizə tədbirləri |
    | --- | --- | --- |
    | Kobud qüvvə hücumu | Hesaba icazəsiz giriş | Güclü, unikal autentifikasiya məlumatları, sorğu tezliyinə məhdudiyyətlər və ikiaddımlı yoxlama. |
    | Verilənlərin ələ keçirilməsi | Məxfi verilənlərin ifşası | Şifrələmə və yoxlanılmış təhlükəsiz bağlantı. |
    | DDoS | Qanuni istifadəçilərin xidmətdən istifadə edə bilməməsi | Trafikin süzgəcdən keçirilməsi, proksi-server və ya idarə olunan DDoS mühafizəsi. |
    | İcazəsiz müdaxilə | İcazəsiz giriş, dəyişiklik və ya verilənlərin oğurlanması | Şəbəkələrarası ekran, yeniləmələr, autentifikasiya və giriş səviyyələri. |
    | Zərərli proqram | Zədələnmiş, oğurlanmış və ya əlçatmaz fayllar | Zərərli proqramlardan mühafizə, avtomatik yeniləmələr, təhlükəsiz yükləmələr və ehtiyat nüsxələr. |
    | Farminq | İstifadəçinin saxta sayta yönləndirilməsi | Ünvanı/sertifikatı yoxlamaq, mühafizə vasitələrini yeniləmək, şübhəli səhifələrə məxfi məlumat daxil etməmək. |
    | Fişinq/sosial mühəndislik | Məxfi məlumatların ifşası | Göndərəni, keçidi, orfoqrafiyanı və üslubu yoxlamaq; etibarlı kanal vasitəsilə təsdiqləmək; şübhəli mesajları bildirmək. |

    ![Şəbəkələrarası ekran/proksi mühafizəsi: qanuni trafikə icazə verilir, şübhəli trafik bloklanır.](cs_diagrams/security_filter.png)
    *Şəbəkələrarası ekran/proksi mühafizəsi: qanuni trafikə icazə verilir, şübhəli trafik bloklanır.*

43. **Autentifikasiya üsulları** - İstifadəçi adı hesabı müəyyən edir, parol isə gizli məlumatı bilməni yoxlayır. Biometrika ölçülən xüsusiyyəti saxlanılmış verilənlərlə müqayisə edir; ikiaddımlı yoxlama ikinci yoxlamanı əlavə edir. Autentifikasiya icazəsiz giriş hallarını azaldır, lakin biometrik verilənlər həssasdır və uyğunluq yoxlamaları qeyri-dəqiq ola bilər.

44. **Digər təhlükəsizlik tədbirləri** - Giriş səviyyələri icazələri məhdudlaşdırır; yeniləmələr məlum zəiflikləri aradan qaldırır; məxfilik parametrləri verilənlərin paylaşılmasını məhdudlaşdırır. Yenilənmiş antivirus və casus proqramlardan mühafizə vasitələri zərərli proqramları aşkarlayır. SSL tədris proqramında təhlükəsiz ötürülmə üçün istifadə olunan termindir; müasir HTTPS-də TLS istifadə olunur.

# Mövzu 6. Avtomatlaşdırılmış və yeni yaranan texnologiyalar

## Alt mövzu 6.1 Avtomatlaşdırılmış sistemlər

### Təriflər

1. **Avtomatlaşdırılmış sistem** - Müəyyən tapşırıqları insanın az müdaxiləsi ilə və ya müdaxiləsi olmadan avtomatik yerinə yetirmək üçün giriş, emal və çıxış qurğularından istifadə edən sistemdir.

### Əsas müddəalar və imtahan məşqi

2. **İdarəetmə dövrü** - Sensor xassəni ölçür və lazım gəldikdə ADC çevrilməsindən sonra ölçmə nəticələrini mikroprosessora göndərir. Mikroprosessor göstəriciləri saxlanılmış qiymətlərlə və ya diapazonla müqayisə edir, dəyişiklik tələb olunarsa icra mexanizminə siqnal göndərir, əks halda uyğun çıxış vəziyyətini saxlayır. İcra mexanizmi mühiti dəyişdirir; sonrakı ölçmələr əks əlaqəni təmin edir və proses təkrarlanır.

   ![Sensor, ADC, prosessor, çıxış və əks əlaqə vasitəsilə qapalı dövrəli temperatur tənzimlənməsi.](cs_diagrams/feedback.png)
   *Sensor, ADC, prosessor, çıxış və əks əlaqə vasitəsilə qapalı dövrəli temperatur tənzimlənməsi.*

3. **İdarəetmə sualına kontekstə uyğun cavab — temperatur** - Temperatur sensoru göstəriciləri verir; ADC analoq göstəriciləri rəqəmsal formaya çevirir. Mikroprosessor qiyməti əvvəlcədən təyin edilmiş temperaturla müqayisə edir. Temperatur çox yüksəkdirsə, siqnal soyutmanı işə salır; hədəf temperatura çatdıqda prosessor soyutmanı söndürür və ya tələb olunan vəziyyəti saxlayır. Sensor göstəriciləri verməyə davam edir.

4. **Nümunələr** - İstixana idarəetməsində prosessor torpaq rütubətinin göstəricilərini saxlanılmış hədlə müqayisə edir və nasosu idarə edir. İşıqlandırma üçün işıq səviyyələrini saxlanılmış hədlə müqayisə edir və lampanı yandırır və ya söndürür. Hava şəraitinin monitorinqi isə göstəriciləri saxlayır, göstərir və ya ötürür; icra mexanizmini idarə etməsi vacib deyil.

5. **Avtomatlaşdırılmış sistemlərin üstünlükləri və çatışmazlıqları**

   | Aspekt | İmtahan üçün əsas məqam |
   | --- | --- |
   | **Üstünlük — fasiləsiz iş** | Tez-tez fasilə vermədən işləyir. |
   | **Üstünlük — sürət** | Dəyişən göstəricilərə tez reaksiya verir. |
   | **Üstünlük — sabit keyfiyyət** | Təkrarlanan tapşırıqları dəqiq yerinə yetirir. |
   | **Üstünlük — təhlükəsizlik** | İnsanların təhlükəli mühitlərə məruz qalmasını azaldır. |
   | **Üstünlük — əmək** | Təkrarlanan əl əməyini azaldır. |
   | **Çatışmazlıq — xərc** | Quraşdırma və texniki xidmət baha ola bilər. |
   | **Çatışmazlıq — etibarlılıq** | Enerji təchizatından və sensorların dəqiq göstəricilərindən asılıdır. |
   | **Çatışmazlıq — çeviklik** | Gözlənilməz şəraitdə yanlış reaksiya verə bilər. |
   | **Çatışmazlıq — məşğulluq** | Bəzi iş yerlərinə tələbatı azalda bilər. |

## Alt mövzu 6.2 Robototexnika

### Təriflər

6. **Robototexnika** - Robotların layihələndirilməsi, hazırlanması və istismarı ilə məşğul olan informatika və mühəndislik sahəsidir.

7. **Robot** - Tapşırıqları avtomatik və ya idarəedici təlimatlara əsasən yerinə yetirən, mexaniki quruluşu və elektron komponentləri olan proqramlaşdırıla bilən maşındır.

### Əsas müddəalar və imtahan məşqi

8. **Robotların xüsusiyyətləri**

   | Xüsusiyyət | İmtahan üçün əsas məqam |
   | --- | --- |
   | **Mexaniki quruluş** | Fiziki gövdəyə və ya hərəkətli hissələrə malikdir. |
   | **Elektrik komponentləri** | Sensorlar, prosessor və icra mexanizmləri kimi komponentlərə malikdir. |
   | **Proqramlaşdırıla bilmə** | Tapşırıqları yerinə yetirmək üçün proqramlaşdırıla bilər. |

   ![Sensor, idarəedici qurğu, oynaqlar və icra mexanizmi olan robot qolunun sxemi.](cs_diagrams/robot.png)
   *Sensor, idarəedici qurğu, oynaqlar və icra mexanizmi olan robot qolunun sxemi.*

9. **Müxtəlif tətbiq sahələrində robotların üstünlükləri və çatışmazlıqları**

   | Tətbiq sahəsi | İmtahan üçün əsas məqam |
   | --- | --- |
   | **Fabrik** | Təkrarlanan tapşırıqların sabit keyfiyyətlə yerinə yetirilməsi; bahalı quraşdırma və yenidən təlim. |
   | **Kənd təsərrüfatı** | Fasiləsiz monitorinq və dəqiqlik; relyef və texniki xidmətlə bağlı çətinliklər. |
   | **Məişət** | Təkrarlanan işi azaldır; mühakimə qabiliyyəti məhduddur. |
   | **Tibb** | Dəqiq kömək; təlim və etibarlılıq tələb edir. |
   | **Nəqliyyat və əyləncə** | Təkrarlana bilən tapşırıqlar; nasazlıqlar və gözlənilməz şərait işin səmərəliliyini məhdudlaşdıra bilər. |

## Alt mövzu 6.3 Süni intellekt

### Təriflər

10. **Süni intellekt (AI)** - Kompüterlərdə intellektual davranışın modelləşdirilməsi ilə məşğul olan informatika sahəsidir.

11. **Maşın öyrənməsi** - Sistemin verilənlərdən öyrəndiyi və gələcək qərarları yaxşılaşdırmaq üçün proseslərini uyğunlaşdırdığı süni intellekt növüdür.

12. **Ekspert sistemi** - Xüsusi sahədə mühakimə yürütmək və tövsiyələr vermək üçün saxlanılmış ekspert biliklərindən və qaydalardan istifadə edən süni intellekt sistemidir.

13. **Bilik bazası** - Ekspert sistemində saxlanılan faktlar və ya xüsusi sahəyə aid biliklərdir.

14. **Qaydalar bazası** - Məlum faktlardan nəticə çıxarmaq üçün istifadə olunan şərti qaydalar toplusudur.

15. **Nəticəçıxarma mexanizmi** - Nəticələr əldə etmək üçün qaydaları mövcud faktlara tətbiq edən komponentdir.

16. **İstifadəçi interfeysi** - İstifadəçinin məlumat daxil etdiyi və nəticələri aldığı ekspert sisteminin hissəsidir.

### Əsas müddəalar və imtahan məşqi

17. **Süni intellektin xüsusiyyətləri**

    | Xüsusiyyət | İmtahan üçün əsas məqam |
    | --- | --- |
    | **Verilənlər və qaydalar** | Verilənləri toplayır və onları emal etmək üçün qaydalardan və ya modeldən istifadə edir. |
    | **Mühakimə** | Məlumatdan qərar və ya proqnoz çıxarmaq üçün istifadə edir. |
    | **Öyrənmə** | Bəzi süni intellekt sistemləri təcrübə əsasında proseslərini və ya verilənlərini uyğunlaşdırır. |

18. **Ekspert sisteminin işləməsi** - İstifadəçi interfeys vasitəsilə məlumat daxil edir. Nəticəçıxarma mexanizmi əvvəlki cavablara əsasən hansı sualları verməli olduğunu müəyyən edir, qaydaları bilik bazasındakı faktlara tətbiq edir və ən çox ehtimal olunan nəticəni müəyyənləşdirir. İnterfeys nəticəni göstərir; bəzi ekspert sistemlərinə izahat vasitəsi daxildir.

    ![İşarələnmiş arxitektura: interfeys, nəticəçıxarma mexanizmi, qaydalar bazası və bilik bazası.](cs_diagrams/expert.png)
    *İşarələnmiş arxitektura: interfeys, nəticəçıxarma mexanizmi, qaydalar bazası və bilik bazası.*

19. **Ekspert sistemlərinin xüsusiyyətləri**

    | Komponent | İmtahan üçün əsas məqam |
    | --- | --- |
    | **Bilik bazası** | Faktları və xüsusi sahəyə aid ekspert məlumatlarını saxlayır. |
    | **Qaydalar bazası** | Faktlara tətbiq etmək üçün qərarvermə qaydalarını saxlayır. |
    | **Nəticəçıxarma mexanizmi** | Nəticə əldə etmək və sonrakı sualları seçmək üçün qaydalardan və faktlardan istifadə edir. |
    | **İstifadəçi interfeysi** | İstifadəçinin daxil etdiyi məlumatları qəbul edir və nəticələri göstərir. |
    | **İzahat vasitəsi** | Mövcud olduğu hallarda tövsiyənin necə əldə edildiyini təsvir edir. |

20. **Ekspert sistemi və maşın öyrənməsinin müqayisəsi** - Ekspert sistemi müəyyən edilmiş faktlar və qaydalardan istifadə edərək mühakimə yürüdür. Maşın öyrənməsi sistemi qanunauyğunluqları təhlil edir, verilənlər üzərində öyrədilə bilər və proqnozları yaxşılaşdırmaq üçün proseslərini və ya modelini uyğunlaşdırır. Müəllimlə öyrənmə nişanlanmış nümunələrdən istifadə edir; müəllimsiz öyrənmə əvvəlcədən verilmiş nişanlar olmadan qanunauyğunluqları tapır.

    ![Öyrədici verilənlər, öyrənmə prosesi, model, yeni giriş və proqnoz.](cs_diagrams/ml.png)
    *Öyrədici verilənlər, öyrənmə prosesi, model, yeni giriş və proqnoz.*

# Mövzu 7. Alqoritmlərin hazırlanması və məsələlərin həlli

## Alt mövzu 7.1 Proqramın hazırlanmasının həyat dövrü və dekompozisiya

### Təriflər

1. **Alqoritm** - Məsələni həll etmək və ya tapşırığı yerinə yetirmək üçün istifadə edilən sonlu, birmənalı addımlar ardıcıllığıdır.

2. **Proqramın hazırlanmasının həyat dövrü** - Məsələnin təhlili, həllin layihələndirilməsi, kodlaşdırılması və yaradılmış proqramın sınaqdan keçirilməsinin strukturlaşdırılmış mərhələləridir.

3. **Abstraksiya** - Məsələnin həlli üçün lazım olan məlumatı saxlayaraq lazımsız təfərrüatların kənarlaşdırılmasıdır.

4. **Dekompozisiya** - Məsələ və ya sistemin daha kiçik, idarə oluna bilən alt məsələlərə və ya altsistemlərə bölünməsidir.

5. **Struktur diaqramı** - Sistemin modullara və alt modullara bölünməsini göstərən iyerarxik diaqramdır.

6. **Blok-sxem** - İstiqamətləndirilmiş axın xətləri ilə birləşdirilmiş standart işarələrdən istifadə edərək alqoritmin qrafik təsviridir.

7. **Psevdokod** - Alqoritmin addımlarını dəqiq, koda bənzər ifadələrlə təsvir etməyin proqramlaşdırma dilindən asılı olmayan strukturlaşdırılmış üsuludur.

### Əsas müddəalar və imtahan məşqi

8. **Təhlil** - Tələb olunan girişləri, emal proseslərini, çıxışları və saxlanmanı müəyyən edin. Məsələni hissələrə ayırın və əlaqəsiz təfərrüatları çıxarmaq üçün abstraksiyadan istifadə edin.

9. **Layihələndirmə** - Struktur diaqramları, blok-sxemlər və ya psevdokodla modulları və alqoritmləri planlaşdırın, uyğun verilənlər strukturlarını və yoxlama üsullarını seçin.

10. **Kodlaşdırma** - Layihəni proqram koduna çevirin, mənalı identifikatorlardan və şərhlərdən istifadə edin, modulları sınaqdan keçirin və düzəldin.

11. **Sınaq** - Gözlənilən nəticəsi məlum olan sınaq verilənlərindən istifadə edin. Faktiki və gözlənilən nəticələri müqayisə edin, xətaları düzəldin və yenidən sınaqdan keçirin.

    ![Hazırlanmanın dörd mərhələsi və təkrarlanan düzəlişlər.](cs_diagrams/pdlc.png)
    *Hazırlanmanın dörd mərhələsi və təkrarlanan düzəlişlər.*

12. **Struktur diaqramına aid suallar** - Yuxarı xana bütün sistemi, budaqlar isə daha kiçik tapşırıqlara bölünmüş altsistemləri göstərir. Müvafiq giriş, emal, saxlanma və çıxış modullarını daxil edin. Blok-sxemdəki romb şəklində qərar işarələrini çəkməyin və iyerarxiya ilə icra ardıcıllığını göstərməyin.

    ![Kitabxanadan kitab götürmə sisteminin modullara bölünməsi nümunəsi.](cs_diagrams/structure.png)
    *Kitabxanadan kitab götürmə sisteminin modullara bölünməsi nümunəsi.*

13. **Blok-sxem qaydaları** - Başlanğıc/son üçün terminator, giriş/çıxış üçün paraleloqram, proses üçün düzbucaqlı, qərar üçün rombdan istifadə edin. Əvvəlcədən müəyyən edilmiş proses iki şaquli tərəfi ikiqat olan düzbucaqlı ilə göstərilir. Qərar budaqlarını işarələyin və istiqaməti oxlarla göstərin; dövrlər üçün qayıdış yolu və əlçatan çıxış olmalıdır.

    ![Alt proqram və oxlar daxil olmaqla standart imtahan blok-sxemi işarələri.](cs_diagrams/flow_symbols.png)
    *Alt proqram və oxlar daxil olmaqla standart imtahan blok-sxemi işarələri.*

14. **Blok-sxem nümunəsi** - İki balı daxil edin və onların orta qiymətini çıxışa verin. Orta qiymət ən azı 50 olarsa «Keçdi», əks halda «Yenidən baxılmalıdır» nəticəsini seçən ikinci qərardan istifadə edin. Hər iki budaq sona çatmalıdır.

    ![Giriş, hesablama və düzgün işarələnmiş seçimlə tam blok-sxem.](cs_diagrams/flow_selection.png)
    *Giriş, hesablama və düzgün işarələnmiş seçimlə tam blok-sxem.*

15. **Alqoritmi təsvir etmək** - Hər bir əmri sadalamaq əvəzinə onun ümumi məqsədini giriş, emal və nəticə baxımından ifadə edin. Məsələn, 10 qiyməti oxuyan və maksimumla müqayisə edən dövr daxil edilmiş 10 qiymətdən ən böyüyünü tapır və göstərir.

## Alt mövzu 7.2 Standart alqoritmlər

### Təriflər

16. **Xətti axtarış** - Uyğunluq tapılana və ya ardıcıllıq bitənədək axtarılan qiyməti hər elementlə növbə ilə müqayisə edərək axtarış aparmaqdır.

17. **Qabarcıq üsulu ilə çeşidləmə** - Siyahı çeşidlənənədək qonşu qiymətləri təkrar müqayisə edən və düzgün sıra ilə yerləşməyənlərin yerini dəyişən çeşidləmə alqoritmidir.

18. **Cəmləmə** - Qiymətləri cari cəmə təkrar əlavə edərək ümumi cəmin hesablanmasıdır.

19. **Sayma** - Müəyyən hadisə baş verdikdə və ya şərt ödəndikdə sayğacın bir vahid artırılmasıdır.

### Əsas müddəalar və imtahan məşqi

20. **Cəm və orta qiymət** - Cəmin başlanğıc qiymətini sıfır təyin edin, hər qiyməti bir dəfə əlavə edin və son cəmi qiymətlərin sıfırdan fərqli sayına bölün.

    ```text
    DECLARE Total, Value, Index : INTEGER
    DECLARE Average : REAL
    Total ← 0
    FOR Index ← 1 TO 5
        INPUT Value
        Total ← Total + Value
    NEXT Index
    Average ← Total / 5
    OUTPUT Average
    ```

    > **Orta qiymət = cəm ÷ say**  
    > Orta qiymət = daxil edilmiş bütün qiymətlərin cəminin qiymətlərin sayına nisbəti.

21. **Şərtə uyğun halların sayılması** - Sayğacın başlanğıc qiymətini sıfır təyin edin və yalnız şərt doğru olduqda onu bir vahid artırın.

    ```text
    DECLARE Count, Number, Index : INTEGER
    Count ← 0
    FOR Index ← 1 TO 5
        INPUT Number
        IF Number > 10
          THEN
            Count ← Count + 1
        ENDIF
    NEXT Index
    OUTPUT Count
    ```

    ![Şərt, artırma və sonlanmanı göstərən sayma dövrü.](cs_diagrams/flow_count.png)
    *Şərt, artırma və sonlanmanı göstərən sayma dövrü.*

22. **Maksimum və minimum** - İlk daxil edilən qiyməti hər iki dəyişənin başlanğıc qiyməti kimi götürün. Qalan hər bir qiyməti saxlanılan hər iki qiymətlə müqayisə edin və yeni maksimum və ya minimum tapıldıqda müvafiq qiyməti yeniləyin.

    ```text
    DECLARE Number, Highest, Lowest, Index : INTEGER
    INPUT Number
    Highest ← Number
    Lowest ← Number
    FOR Index ← 2 TO 5
        INPUT Number
        IF Number > Highest
          THEN
            Highest ← Number
        ENDIF
        IF Number < Lowest
          THEN
            Lowest ← Number
        ENDIF
    NEXT Index
    OUTPUT "Ən böyük: ", Highest, " Ən kiçik: ", Lowest
    ```

23. **Xətti axtarış nümunəsi** - İndeksi massivin sərhədləri daxilində saxlayaraq hər elementi axtarılan qiymətlə növbə ilə müqayisə edin. Uyğunluq tapıldıqda və ya massiv bitdikdə dayanın və nəticəni çıxışa verin.

    ```text
    // Values[1:5] əvvəlcədən doldurulub
    DECLARE Target, Index, Position : INTEGER
    DECLARE Found : BOOLEAN
    INPUT Target
    Index ← 1
    Found ← FALSE
    Position ← 0
    WHILE Index <= 5 AND NOT Found DO
        IF Values[Index] = Target
          THEN
            Found ← TRUE
            Position ← Index
          ELSE
            Index ← Index + 1
        ENDIF
    ENDWHILE
    IF Found
      THEN
        OUTPUT "Tapıldığı mövqe: ", Position
      ELSE
        OUTPUT "Tapılmadı"
    ENDIF
    ```

    ![Axtarılan qiymət tapılanadək massiv üzrə axtarış.](cs_diagrams/search.png)
    *Axtarılan qiymət tapılanadək massiv üzrə axtarış.*

24. **Xətti axtarışın və qabarcıq üsulu ilə çeşidləmənin seçilməsi** - Xətti axtarış çeşidlənməmiş verilənlərdə işləyir və uyğunluq tapılanadək və ya sona qədər elementləri yoxlayır. Qabarcıq üsulu qonşu elementləri təkrar müqayisə edir və yanlış sırada olanların yerini dəyişərək qiymətləri nizamlayır. Yazılarda bir neçə sahə və ya paralel massivlər olduqda bütün əlaqəli verilənlərin yerini birlikdə dəyişin.

25. **Qabarcıq üsulu ilə çeşidləmə nümunəsi** - Qonşu elementləri müqayisə edin və müvəqqəti dəyişənlə düzgün sırada olmayanların yerini dəyişin. Siyahı çeşidlənənədək və ya heç bir yerdəyişmə olmayana qədər keçidləri təkrarlayın, indeksləri sərhədlər daxilində saxlayın.

    ```text
    // Values[1:5] əvvəlcədən doldurulub
    DECLARE Pass, Index, Temp : INTEGER
    FOR Pass ← 1 TO 4
        FOR Index ← 1 TO 5 - Pass
            IF Values[Index] > Values[Index + 1]
              THEN
                Temp ← Values[Index]
                Values[Index] ← Values[Index + 1]
                Values[Index + 1] ← Temp
            ENDIF
        NEXT Index
    NEXT Pass
    ```

    ![Yerdəyişmələrin vurğulandığı artan sıra üzrə qabarcıq çeşidləməsinin keçidləri.](cs_diagrams/bubble.png)
    *Yerdəyişmələrin vurğulandığı artan sıra üzrə qabarcıq çeşidləməsinin keçidləri.*

## Alt mövzu 7.3 Validasiya, verifikasiya, sınaq və izləmə cədvəlləri

### Təriflər

26. **Validasiya (uyğunluğun yoxlanması)** - Daxil edilən verilənlərin müəyyən qaydalara uyğunluğunu, məqbul və ya qəbul edilə bilən olmasını avtomatik yoxlamaqdır; faktiki düzgünlüyə zəmanət vermir.

27. **Verifikasiya (dəqiqliyin yoxlanması)** - Verilənlərin ilkin mənbədən dəqiq daxil edildiyini və ya köçürüldüyünü yoxlamaqdır.

28. **Normal sınaq verilənləri** - Proqramın qəbul etməli olduğu, gözlənilən diapazondakı etibarlı qiymətlərdir.

29. **Anormal sınaq verilənləri** - Proqramın rədd etməli olduğu etibarsız qiymətlərdir.

30. **Ekstremal sınaq verilənləri** - Qaydanın icazə verdiyi ən kiçik və ya ən böyük etibarlı qiymətlərdir.

31. **Sərhəd sınaq verilənləri** - Qəbul sərhədinin hər iki tərəfindəki, o cümlədən ən yaxın etibarlı və ən yaxın etibarsız qiymətlərdir.

32. **İzləmə cədvəli** - Alqoritmin əllə icra sınağı zamanı müvafiq addımlarda dəyişənlərin qiymətlərindəki dəyişiklikləri, çıxışları və sorğuları qeyd edən cədvəldir.

### Əsas müddəalar və imtahan məşqi

33. **Validasiya yoxlamaları** - Qaydaya uyğun yoxlama növünü seçin və onun qəbuledilməz girişləri necə rədd etdiyini izah edin.

    | Yoxlama | Qayda və nümunə |
    | --- | --- |
    | Diapazon | Qiymət icazə verilən hədlər arasında yerləşir (0–100). |
    | Uzunluq | Simvolların sayı düzgündür (altı simvollu rezervasiya kodu). |
    | Tip | Verilənlər tələb olunan tipə aiddir (tam ədəd). |
    | Mövcudluq | Məcburi giriş sahəsi boş deyil. |
    | Format | Müəyyən nümunəyə uyğundur (iki hərfdən sonra dörd rəqəm). |
    | Yoxlama rəqəmi | Digər rəqəmlərdən bir rəqəmi təkrar hesablayın və daxil edilən rəqəmlə müqayisə edin. |

34. **Verifikasiya üsulları** - Vizual yoxlama daxil edilən verilənləri ilkin mənbə ilə müqayisə edir və fərqləri düzəldir. İkiqat daxil etmə verilənlərin iki dəfə müstəqil daxil edilməsini tələb edir; kompüter iki nüsxəni müqayisə edir və fərq varsa düzəliş tələb edir. Heç bir üsul ilkin verilənlərin etibarlılığına zəmanət vermir.

35. **Sınaq verilənləri nümunəsi** - 0-dan 100-dək (hədlər daxil olmaqla) tam ədəd şəklində bal üçün qiymətləri və onların gözlənilən nəticəsini seçin.

    | Tip | Nümunə | Gözlənilən nəticə |
    | --- | --- | --- |
    | Normal | 65 | Qəbul |
    | Anormal | 150 | Rədd |
    | Ekstremal aşağı/yuxarı | 0, 100 | Hər ikisini qəbul et |
    | Aşağı sərhəd | −1, 0 | Rədd, qəbul |
    | Yuxarı sərhəd | 100, 101 | Qəbul, rədd |

36. **Validasiya dövrü** - Qiymət qəbul şərtini ödəyənədək sorğunu təkrarlayın. Aşağı və yuxarı etibarsız halları OR, aşağı və yuxarı etibarlı halları AND ilə birləşdirin. Sual xəta mesajı tələb edirsə, onu yalnız etibarsız girişdən sonra çıxışa verin.

    ```text
    DECLARE Score : INTEGER
    REPEAT
        OUTPUT "0-dan 100-dək bal daxil edin"
        INPUT Score
        IF Score < 0 OR Score > 100
          THEN
            OUTPUT "Yanlış bal"
        ENDIF
    UNTIL Score >= 0 AND Score <= 100
    OUTPUT Score
    ```

    ![Son şərtli validasiya blok-sxemi; etibarsız budaq girişə qayıdır.](cs_diagrams/flow_validation.png)
    *Son şərtli validasiya blok-sxemi; etibarsız budaq girişə qayıdır.*

37. **İzləmə cədvəli üsulu** - Alqoritmi dəqiq icra ardıcıllığı ilə əllə yoxlayın, başlanğıc qiymətlərini və dəyişmiş qiymətləri, tələb olunduqda çıxışları və dövr sayğaclarını qeyd edin. Bütün verilən sətirləri doldurmaq əvəzinə budaqlara və sonlanma şərtlərinə əməl edin; tələb edilmirsə dəyişməyən qiymətləri təkrarlamayın.

    ```text
    DECLARE Index, Total : INTEGER
    Total ← 0
    FOR Index ← 1 TO 3
        Total ← Total + Index * 2
    NEXT Index
    OUTPUT Total
    ```

    | Addım | İndeks | Cəm | Çıxış |
    | --- | --- | --- | --- |
    | Başlanğıc qiyməti | – | 0 | – |
    | Birinci təkrar | 1 | 2 | – |
    | İkinci təkrar | 2 | 6 | – |
    | Üçüncü təkrar | 3 | 12 | – |
    | Dövrdən sonra | – | – | 12 |

38. **Xətalar və düzəlişlər** - Sintaksis xətası dilin qaydalarını pozur; məntiqi xəta yanlış nəticə verir; icra xətası proqram işləyərkən yaranır. Yanlış sətri müəyyən edin və lazım olduqda sintaksisini, şərtini, başlanğıc qiymətini, sərhədlərini, tipini və ya hesablamasını düzəldin.

# Mövzu 8. Proqramlaşdırma

## Alt mövzu 8.1 Proqramlaşdırma anlayışları

### Təriflər

1. **Dəyişən** - Saxlanılan qiyməti icra zamanı dəyişə bilən, adı olan yaddaş sahəsidir.

2. **Sabit** - Proqramın icrası zamanı dəyişməyən, adı olan qiymətdir.

3. **İdentifikator** - Dəyişənə, sabitə, massivə və ya alt proqrama istinad etmək üçün istifadə olunan mənalı addır.

4. **Tam ədəd (INTEGER)** - Mənfi qiymətlər və sıfır daxil olmaqla tam ədədləri təmsil edən verilənlər tipidir.

5. **Həqiqi ədəd (REAL)** - Kəsr hissəsi ola bilən ədədləri təmsil edən verilənlər tipidir.

6. **Simvol (CHAR)** - Bir simvol saxlayan verilənlər tipidir.

7. **Sətir (STRING)** - Mətn kimi qəbul edilən simvollar ardıcıllığıdır.

8. **Məntiqi tip (BOOLEAN)** - İki məntiqi qiymətdən birini, TRUE (doğru) və ya FALSE (yanlış) qiymətini saxlayan verilənlər tipidir.

9. **Ardıcıllıq** - İdarəetmə axını dəyişmədikdə əmrlərin yazıldığı sırada icra edilməsidir.

10. **Seçim** - Şərtə və ya qiymətə əsasən hansı əmrlərin icra ediləcəyini seçməkdir.

11. **Təkrarlanma** - Dövr vasitəsilə əmrlər blokunun təkrar icra edilməsidir.

12. **Sayğacla idarə olunan dövr** - Müəyyən edilmiş sayda təkrarlanan dövrdür.

13. **Ön şərtli dövr** - Gövdəsini icra etməzdən əvvəl şərti yoxlayan və sıfır dəfə də icra oluna bilən dövrdür.

14. **Son şərtli dövr** - Gövdəsini icra etdikdən sonra şərti yoxlayan, buna görə gövdəsi ən azı bir dəfə icra olunan dövrdür.

15. **Prosedur** - Tapşırığı yerinə yetirən və ifadənin bir hissəsi kimi qiymət qaytarmayan, adı olan alt proqramdır.

16. **Funksiya** - Çağırıldığı nöqtəyə bir qiymət qaytaran, adı olan alt proqramdır.

17. **Parametr** - Alt proqram çağırıldıqda qiymət qəbul edən, adı olan girişdir.

18. **Lokal dəyişən** - Alt proqram daxilində elan edilən və yalnız öz lokal görünmə sahəsində əlçatan olan dəyişəndir.

19. **Qlobal dəyişən** - Alt proqramlardan kənarda elan edilən və görünmə sahəsinin icazə verdiyi bütün proqram hissələrində əlçatan olan dəyişəndir.

### Əsas müddəalar və imtahan məşqi

20. **Elan, mənimsətmə və giriş/çıxış** - Tipi göstərmək üçün DECLARE, sabit qiymət üçün CONSTANT, mənimsətmə üçün sol oxdan istifadə edin. OUTPUT verilənləri göstərir; INPUT istifadəçi girişini dəyişəndə saxlayır. Simvol literalları tək, sətirlər isə qoşa dırnaqla yazılır.

    ```text
    DECLARE Name : STRING
    DECLARE Grade : CHAR
    DECLARE Mark : INTEGER
    DECLARE Average : REAL
    DECLARE Passed : BOOLEAN
    CONSTANT PassMark ← 50
    INPUT Name
    INPUT Mark
    Passed ← Mark >= PassMark
    OUTPUT Name, Passed
    ```

21. **Hesabi əməliyyatlar və müqayisələr** - +, −, *, / və ^ işarələrindən istifadə edin; tam bölmə qisməti üçün DIV(a,b), qalıq üçün MOD(a,b) işlədin. =, <>, <, <=, >, >= müqayisələri məntiqi qiymətlər qaytarır. Psevdokodda mənimsətmə üçün = deyil, ← istifadə edin.

    | İfadə | Nəticə |
    | --- | --- |
    | DIV(17, 5) | 3 |
    | MOD(17, 5) | 2 |
    | 17 / 5 | 3.4 |
    | 2 ^ 3 | 8 |
    | 7 <> 9 | TRUE |

22. **Məntiqi ifadələr** - AND yalnız hər iki operand doğru olduqda doğrudur; OR daxil edicidir (biri və ya hər ikisi doğru); NOT qiyməti əksinə çevirir. Mötərizələr hesablama ardıcıllığını aydın göstərir.

23. **IF seçimi** - IF şərt THEN, ixtiyari ELSE və ENDIF istifadə edin. Budaqda başqa qərar lazım olduqda iç-içə IF yazın. Aşağı və yuxarı həddi olan diapazonda hər iki şərt ödənməlidir.

    ```text
    DECLARE Mark : INTEGER
    INPUT Mark
    IF Mark >= 50
      THEN
        IF Mark >= 80
          THEN
            OUTPUT "Əla"
          ELSE
            OUTPUT "Keçdi"
        ENDIF
      ELSE
        OUTPUT "Yenidən baxılmalıdır"
    ENDIF
    ```

24. **CASE seçimi** - CASE OF identifikatordan sonra müxtəlif halları və istəyə görə OTHERWISE yazın, ENDCASE ilə bitirin. Mürəkkəb şərtlər və ya diapazonlar üçün IF işlədin. Seçilmiş budaq bir dəfə icra edilir, uyğun gələn bütün budaqlar deyil.

    ```text
    DECLARE Choice : CHAR
    INPUT Choice
    CASE OF Choice
        'A' : OUTPUT "A variantı"
        'B' : OUTPUT "B variantı"
        'C' : OUTPUT "C variantı"
        OTHERWISE OUTPUT "Yanlış seçim"
    ENDCASE
    ```

25. **FOR dövrü** - Məlum sayda təkrarlanma üçün başlanğıc və son hədlər daxil olmaqla FOR və NEXT identifikatordan istifadə edin. STEP artım addımını dəyişə bilər; mənfi addım geriyə saymağa imkan verir.

    ```text
    DECLARE Index : INTEGER
    FOR Index ← 1 TO 5
        OUTPUT Index
    NEXT Index
    FOR Index ← 5 TO 1 STEP -1
        OUTPUT Index
    NEXT Index
    ```

26. **WHILE dövrü** - Şərt hər təkrardan əvvəl yoxlanır və gövdə yalnız şərt doğru olduqda icra olunur. Dövrün sonlanmasını təmin etmək üçün dövr daxilində müvafiq dəyişəni dəyişdirin.

    ```text
    DECLARE Number : INTEGER
    Number ← 5
    WHILE Number > 0 DO
        OUTPUT Number
        Number ← Number - 1
    ENDWHILE
    ```

27. **REPEAT dövrü** - Gövdə ən azı bir dəfə icra olunur və UNTIL şərti yanlış olduqca təkrarlanır. Giriş ən azı bir dəfə alınmalıdırsa, validasiya üçün istifadə edin.

    ```text
    DECLARE Number : INTEGER
    REPEAT
        OUTPUT "Müsbət ədəd daxil edin"
        INPUT Number
    UNTIL Number > 0
    ```

    ![Ön şərtli və son şərtli blok-sxemlərin müqayisəsi.](cs_diagrams/loop_types.png)
    *Ön şərtli və son şərtli blok-sxemlərin müqayisəsi.*

28. **Sətirlərlə işləmə** - LENGTH simvolların sayını qaytarır; SUBSTRING başlanğıc mövqeyini və simvolların sayını qəbul edir; UCASE və LCASE hərflərin registrini dəyişdirir. Proqramın qaydalarına uyğun olaraq bu nümunələrdə indeksləmə birdən başlayır.

    ```text
    DECLARE Word : STRING
    Word ← "Kompüter"
    OUTPUT LENGTH(Word)          // 8
    OUTPUT SUBSTRING(Word, 1, 3) // "Kom"
    OUTPUT UCASE(Word)           // "KOMPÜTER"
    OUTPUT LCASE(Word)           // "kompüter"
    ```

29. **Kitabxana alt proqramları** - ROUND(qiymət, mərtəbə sayı) göstərilən onluq mərtəbəyədək yuvarlaqlaşdırır. Cambridge psevdokodunda RANDOM() 0-dan 1-dək, hədlər daxil olmaqla təsadüfi həqiqi ədəd qaytarır. ROUND(RANDOM()*9,0)+1 1-dən 10-dək tam ədədlər qaytarır, lakin uc qiymətlərin ehtimalı orta qiymətlərdən aşağıdır; bərabər ehtimallı nəticə verdiyini deməyin. DIV və MOD iki arqumentli formadan istifadə edir.

    ```text
    DECLARE RoundedValue, RandomValue : REAL
    DECLARE Choice : INTEGER
    RoundedValue ← ROUND(12.3456, 2) // 12.35
    RandomValue ← RANDOM()
    Choice ← ROUND(RandomValue * 9, 0) + 1
    OUTPUT DIV(17, 5), MOD(17, 5)    // 3, 2
    ```

30. **Prosedurlar və funksiyalar** - Alt proqramları əsas alqoritmdən əvvəl müəyyən edin. Proseduru CALL ilə çağırın; funksiyanı CALL olmadan ifadənin və ya mənimsətmənin tərkibində işlədin. Funksiyalar üçün parametrlərin və qaytarılan qiymətin tipini elan edin. Proqram ən çox üç parametr tələb edir.

    ```text
    PROCEDURE ShowResult(Name : STRING, Mark : INTEGER)
        OUTPUT Name, " bal topladı: ", Mark
    ENDPROCEDURE
    
    FUNCTION Mean(A : INTEGER, B : INTEGER) RETURNS REAL
        RETURN (A + B) / 2
    ENDFUNCTION
    
    DECLARE Average : REAL
    CALL ShowResult("Sam", 75)
    Average ← Mean(70, 80)
    OUTPUT Average
    ```

    ![Funksiya çağırışı zamanı idarəetmə və verilənlər axını.](cs_diagrams/call.png)
    *Funksiya çağırışı zamanı idarəetmə və verilənlər axını.*

31. **Görünmə sahəsi və texniki xidmətin asanlığı** - Mənalı identifikatorlar dəyişənlərin məqsədini göstərir; şərhlər bölmələri izah edir. Ardıcıllı girintilər iç-içə blokları aydınlaşdırır. Alt proqramlar təkrarı azaldır, sınağı və texniki xidməti asanlaşdırır. Mümkün olduqda lokal dəyişənlərdən istifadə edin və iç-içə yerləşdirməni tələb olunan həddə saxlayın.

## Alt mövzu 8.2 Massivlər

### Təriflər

32. **Massiv** - İndeks və ya indekslər vasitəsilə müraciət edilən eyni tipli elementlərin adı olan toplusudur.

33. **Birölçülü massiv** - Ardıcıllıqdakı hər elementə müraciət etmək üçün bir indeksdən istifadə edən massivdir.

34. **İkiölçülü massiv** - Sətir və sütunlarda düzülmüş elementlərə müraciət etmək üçün iki indeksdən istifadə edən massivdir.

### Əsas müddəalar və imtahan məşqi

35. **Birölçülü massivlər** - Massivi aydın sərhədlər və tiplə elan edin, sonra indekslə mövqelərə müraciət edin. İlk indeks sıfır və ya bir ola bilər; sualda göstərilən sərhədlərdən istifadə edin. Nümunə: 1-dən 5-dək indekslənmiş ballar.

    ```text
    DECLARE Marks : ARRAY[1:5] OF INTEGER
    DECLARE Index, Total : INTEGER
    Total ← 0
    FOR Index ← 1 TO 5
        INPUT Marks[Index]
        Total ← Total + Marks[Index]
    NEXT Index
    OUTPUT Total / 5
    ```

    ![İndeksləri və qiymətləri göstərilən birölçülü massiv.](cs_diagrams/array1.png)
    *İndeksləri və qiymətləri göstərilən birölçülü massiv.*

36. **İkiölçülü massivlər** - Sətir və sütun üçün ayrıca diapazonlar elan edin, [Sətir, Sütun] şəklində müraciət edin və cədvəli doldurmaq və ya oxumaq üçün iç-içə dövrlərdən istifadə edin. Sətir cəmini xarici dövrün daxilində, lakin daxili dövrdən əvvəl sıfırlayın.

    ```text
    DECLARE Scores : ARRAY[1:3, 1:4] OF INTEGER
    DECLARE Row, Column, RowTotal : INTEGER
    FOR Row ← 1 TO 3
        RowTotal ← 0
        FOR Column ← 1 TO 4
            INPUT Scores[Row, Column]
            RowTotal ← RowTotal + Scores[Row, Column]
        NEXT Column
        OUTPUT "Sətrin orta balı: ", RowTotal / 4
    NEXT Row
    ```

    ![Sətirlər, sütunlar və [2,3] mövqeyində vurğulanmış element.](cs_diagrams/array2.png)
    *Sətirlər, sütunlar və [2,3] mövqeyində vurğulanmış element.*

37. **Paralel massivlər** - Müxtəlif massivlərdəki əlaqəli qiymətləri (məsələn, adları və balları) əlaqələndirmək üçün eyni indeksdən istifadə edin. Balları əlaqəni qoruyaraq çeşidləyirsinizsə, eyni əməliyyatda adların da yerini dəyişin.

38. **Massiv xətaları** - Elan edilmiş sərhədlərdən kənar indeksdən istifadə etməyin; düzgün dövr diapazonları seçin və bütöv massivi bir element kimi qəbul etməyin. Sayğacların və cəmlərin başlanğıc qiymətlərini düzgün görünmə sahəsində təyin edin.

## Alt mövzu 8.3 Fayllarla işləmə

### Təriflər

39. **Fayl** - Proqramın sonra əldə edə bilməsi üçün ikinci dərəcəli yaddaşda saxlanılan, adı olan verilənlər toplusudur.

### Əsas müddəalar və imtahan məşqi

40. **Faylların oxunması və yazılması** - Tələbə uyğun olaraq OPENFILE ilə READ və ya WRITE rejimindən istifadə edin. READFILE verilənləri oxuyur; WRITEFILE verilənləri yazır. Bitirdikdə CLOSEFILE istifadə edin.

    ```text
    DECLARE TextLine : STRING
    DECLARE Index : INTEGER
    OPENFILE "Notes.txt" FOR READ
    OPENFILE "Copy.txt" FOR WRITE
    // Notes.txt faylında ən azı 3 sətir olduğu məlumdur
    FOR Index ← 1 TO 3
        READFILE "Notes.txt", TextLine
        WRITEFILE "Copy.txt", TextLine
    NEXT Index
    CLOSEFILE "Notes.txt"
    CLOSEFILE "Copy.txt"
    ```

41. **İmtahan məşqi** - Məlum sayda sətri tələb edən tapşırıqlar üçün sayğacla idarə olunan dövrdən istifadə edin. Verilənlərin tipini, fayl adını, rejimi və dəyişənləri dəqiq uyğunlaşdırın. Yazmaq üçün READFILE işlətməyin və bağlama əməliyyatını unutmayın.

## İmtahan məşqi: Birləşdirilmiş ssenari (7–8-ci mövzular)

### Əsas müddəalar və imtahan məşqi

42. **Müstəqil ssenari** - Beş şagirdin hər birinin 0–100 aralığında üç tam ədəd balı var. Adları daxil edin və hər balın uyğunluğunu yoxlayın; hər şagirdin orta balını hesablayın, orta balı ən azı 50 olan şagirdləri sayın və ən yüksək orta balı adla birlikdə göstərin. 5×3 massiv və adlar massivi əvvəlcə boşdur. Bu, Cambridge-dən köçürülmüş sual deyil, müstəqil məşq tapşırığıdır.

    ```text
    DECLARE Names : ARRAY[1:5] OF STRING
    DECLARE Scores : ARRAY[1:5, 1:3] OF INTEGER
    DECLARE Student, Test, Score, Total, PassCount : INTEGER
    DECLARE Average, Highest : REAL
    DECLARE BestName : STRING
    PassCount ← 0
    FOR Student ← 1 TO 5
        OUTPUT "Şagirdin adını daxil edin"
        INPUT Names[Student]
        Total ← 0
        FOR Test ← 1 TO 3
            OUTPUT "0-dan 100-dək bal daxil edin"
            INPUT Score
            WHILE Score < 0 OR Score > 100 DO
                OUTPUT "Yanlış bal; yenidən daxil edin"
                INPUT Score
            ENDWHILE
            Scores[Student, Test] ← Score
            Total ← Total + Score
        NEXT Test
        Average ← Total / 3
        OUTPUT Names[Student], " orta balı: ", Average
        IF Average >= 50
          THEN
            PassCount ← PassCount + 1
        ENDIF
        IF Student = 1
          THEN
            Highest ← Average
            BestName ← Names[Student]
          ELSE
            IF Average > Highest
              THEN
                Highest ← Average
                BestName ← Names[Student]
            ENDIF
        ENDIF
    NEXT Student
    OUTPUT "Keçənlərin sayı: ", PassCount
    OUTPUT "Ən böyük: ", BestName, " ", Highest
    ```

43. **Cavabın qurulması** - Bütün tələb olunan girişləri, prosesləri və çıxışları müəyyən edin; dəyişənlərin başlanğıc qiymətlərini düzgün görünmə sahəsində təyin edin, düzgün sərhədlərdən istifadə edin, girişin uyğunluğunu yoxlayın və hər sətirin nəticəsini hesablayın. Maksimum dəyişdikdə adlar kimi əlaqəli qiymətləri saxlayın; tələb edilən bütün nəticələri göstərin və sınaq hallarını əllə icra edərək yoxlayın.

# Mövzu 9. Verilənlər bazaları

## Alt mövzu 9.1 Bircədvəlli verilənlər bazaları və verilənlər tipləri

### Təriflər

1. **Verilənlər bazası** - Saxlanıla, axtarıla və yenilənə bilən əlaqəli verilənlərin nizamlanmış toplusudur.

2. **Cədvəl** - Sətirlərdən (yazılardan) və sütunlardan (sahələrdən) ibarət verilənlər bazası strukturudur.

3. **Sahə** - Verilənlər bazası cədvəlində hər yazı üçün saxlanılan bir atributdur.

4. **Yazı** - Bir element və ya obyekti təsvir edən sahələr toplusudur.

5. **İlkin açar** - Hər yazını müəyyən edən təkrarlanmayan və boş olmayan qiymətə malik sahə (və ya sahələr birləşməsi).

6. **Strukturlaşdırılmış sorğu dili (SQL)** - Relyasiya tipli verilənlər bazalarında verilənlərə sorğu göndərmək və onları dəyişdirmək üçün istifadə olunan dildir.

### Əsas müddəalar və imtahan məşqi

7. **Sahə tiplərinin seçilməsi** - Qarışıq simvollar və ya sıfırla başlayan identifikatorlar üçün mətn/əlifba-rəqəm tipi, bir simvol üçün CHAR, doğru/yanlış üçün BOOLEAN, tam ədədlər üçün INTEGER, onluq kəsrlər üçün REAL və tarix və vaxt üçün tarix/vaxt tipindən istifadə edin.

8. **Cədvəl nümunəsi** - Kitablar adlı tək cədvəl. Hər yazının fərqli, boş olmayan identifikatoru olduğuna görə KitabID ilkin açardır; kitab adı mütləq unikal olmaya bilər.

   | KitabID | Ad | Janr | Sehifeler | Movcuddur |
   | --- | --- | --- | --- | --- |
   | B01 | Orbit | Elm | 120 | TRUE |
   | B02 | Çay | Bədii | 180 | FALSE |
   | B03 | İşıq | Elm | 90 | TRUE |
   | B04 | Atlas | Məlumat | 250 | TRUE |

   ![Kitablar cədvəlində işarələnmiş sahə, yazı və ilkin açar.](cs_diagrams/database.png)
   *Kitablar cədvəlində işarələnmiş sahə, yazı və ilkin açar.*

9. **Verilənlər bazasının validasiyası** - KitabID üçün mövcudluq, format və unikallıq yoxlamaları; Sehifeler üçün tam ədəd və müsbət diapazon yoxlaması; Movcuddur məntiqi tipdə olmalıdır. İlkin açar təkrarlanmamalıdır. İlkin açarı mövqeyinə görə birinci sahə ilə qarışdırmayın.

10. **İlkin açarın seçilməsi** - İlkin açar hər yazını unikal şəkildə fərqləndirməlidir. Qiymətlər təkrarlana bilərsə, ad, qiymət və ya tarix uyğun deyil; heç vaxt təkrarlanmayan KitabID kimi unikal identifikatordan istifadə edin.

## Alt mövzu 9.2 SQL sorğuları

### Əsas müddəalar və imtahan məşqi

11. **SELECT və FROM** - SELECT qaytarılacaq sahələri müəyyən edir (SELECT * bütün sahələr deməkdir), FROM cədvəlin adını göstərir, WHERE isə yalnız şərti ödəyən yazıları seçir.

    ```sql
    SELECT Ad, Sehifeler
    FROM Kitablar
    WHERE Janr = 'Elm'
    
    -- Nəticə: Orbit 120, İşıq 90 (sıra müəyyən edilməyib)
    ```

12. **AND/OR və sıralama** - Hər iki şərt ödənməlidirsə AND, biri və ya hər ikisi ödənə bilərsə OR istifadə edin. Birləşdirilmiş şərtlər üçün mötərizələrdən istifadə edin. ORDER BY qaytarılan yazıları sıralayır; ASC artan, DESC azalan sıra deməkdir (proqram bunları ASCENDING/DESCENDING kimi təsvir edir). Mətn literalları dırnaq içində yazılmalıdır.

    ```sql
    SELECT KitabID, Ad, Sehifeler
    FROM Kitablar
    WHERE Movcuddur = TRUE AND Sehifeler >= 100
    ORDER BY Sehifeler DESC
    
    -- Nəticə: B04 Atlas 250; B01 Orbit 120
    ```

13. **Aqreqat sorğuları** - COUNT yazıları sayır (COUNT(*) sətirləri sayır); SUM ədədi qiymətləri cəmləyir. WHERE şərti daxil edilən yazıları məhdudlaşdıra bilər. Kitablar nümunəsində mövcud kitabların COUNT nəticəsi 3, elmi kitabların səhifələrinin SUM nəticəsi 210-dur.

    ```sql
    SELECT COUNT(*)
    FROM Kitablar
    WHERE Movcuddur = TRUE
    
    SELECT SUM(Sehifeler)
    FROM Kitablar
    WHERE Janr = 'Elm'
    ```

14. **SQL nəticəsinin proqnozlaşdırılması** - Əvvəlcə WHERE şərtini tətbiq edin, sonra tələb olunan sahələri seçin, uyğun yazılar üzrə aqreqat qiymətləri hesablayın və müəyyən edilmiş sıralamanı tətbiq edin. Proqram bircədvəlli sorğulardan istifadə edir.

# Mövzu 10. Bul məntiqi

## Alt mövzu 10.1 Məntiq elementləri və doğruluq cədvəlləri

### Təriflər

1. **NOT elementi (DEYİL)** - Giriş 0 olduqda çıxışa 1, giriş 1 olduqda çıxışa 0 verən birgirişli məntiq elementidir.

2. **AND elementi (VƏ)** - Yalnız hər iki giriş 1 olduqda çıxışa 1 verən ikigirişli məntiq elementidir.

3. **OR elementi (VƏ YA)** - Ən azı bir giriş 1 olduqda, o cümlədən hər ikisi 1 olduqda çıxışa 1 verən ikigirişli məntiq elementidir.

4. **NAND elementi (VƏ-DEYİL)** - AND nəticəsinin əksini çıxışa verən, yalnız hər iki giriş 1 olduqda 0 verən ikigirişli məntiq elementidir.

5. **NOR elementi (VƏ YA-DEYİL)** - OR nəticəsinin əksini çıxışa verən, yalnız hər iki giriş 0 olduqda 1 verən ikigirişli məntiq elementidir.

6. **XOR (EOR) elementi (İstisnaedici VƏ YA)** - Yalnız iki girişi fərqli olduqda çıxışa 1 verən ikigirişli məntiq elementidir.

7. **Məntiq sxemi** - Giriş qiymətləri üzərində Bul əməliyyatı yerinə yetirən birləşdirilmiş məntiq elementləri quruluşudur.

8. **Doğruluq cədvəli** - İkilik girişlərin hər mümkün birləşməsi üçün çıxışı göstərən cədvəldir.

### Əsas müddəalar və imtahan məşqi

9. **Standart məntiq elementi işarələri** - Proqramda qəbul edilmiş element formalarından istifadə edin: NOT, NAND və NOR üçün inversiya dairələri, XOR üçün əlavə əyri giriş xətti. NOT-un bir giriş naqili, digər elementlərin dəqiq iki giriş naqili var.

   ![Giriş və çıxış naqilləri aydın göstərilən altı standart məntiq elementi.](cs_diagrams/gates.png)
   *Giriş və çıxış naqilləri aydın göstərilən altı standart məntiq elementi.*

10. **Doğruluq cədvəlləri** - n giriş üçün 2ⁿ mümkün kombinasiya var. İkilik sıranı qoruyun (iki giriş üçün 00, 01, 10, 11). Sxemi yoxlamağa kömək etdikdə aralıq sütunları əlavə edin.

    | A | B | AND | OR | NAND | NOR | XOR |
    | --- | --- | --- | --- | --- | --- | --- |
    | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
    | 0 | 1 | 0 | 1 | 1 | 0 | 1 |
    | 1 | 0 | 0 | 1 | 1 | 0 | 1 |
    | 1 | 1 | 1 | 1 | 0 | 0 | 0 |

    | A | NOT A |
    | --- | --- |
    | 0 | 1 |
    | 1 | 0 |

    > **Doğruluq cədvəlinin sətirlərinin sayı = 2ⁿ**  
    > Kombinasiyaların sayı = ikinin girişlərin sayı qüvvətinə yüksəldilməsi.

## Alt mövzu 10.2 Məntiq sxemləri, ifadələr və məsələ şərtləri

### Əsas müddəalar və imtahan məşqi

11. **Müddəadan ifadəyə keçid** - «Deyil»i NOT, «hər ikisi»ni AND, «ən azı biri»ni OR, «ikisindən yalnız biri»ni XOR ilə ifadə edin. Qruplaşdırılmış əməliyyatları göstərmək üçün mötərizələrdən istifadə edin. Sxem çəkərkən ifadəni sadələşdirmədən, olduğu kimi tətbiq edin.

12. **Məntiq sxemi nümunəsi 1** - A və B hər ikisi 1-dirsə və ya C 0-dırsa, X çıxışı 1 olur. İfadə: X = (A AND B) OR (NOT C). AND, NOT və son OR elementini çəkin. A, B, C və X-i işarələyin.

    ![İki budaqlı və bir çıxışlı AND/NOT/OR sxemi.](cs_diagrams/logic1.png)
    *İki budaqlı və bir çıxışlı AND/NOT/OR sxemi.*

    | A | B | C | A AND B | NOT C | X |
    | --- | --- | --- | --- | --- | --- |
    | 0 | 0 | 0 | 0 | 1 | 1 |
    | 0 | 0 | 1 | 0 | 0 | 0 |
    | 0 | 1 | 0 | 0 | 1 | 1 |
    | 0 | 1 | 1 | 0 | 0 | 0 |
    | 1 | 0 | 0 | 0 | 1 | 1 |
    | 1 | 0 | 1 | 0 | 0 | 0 |
    | 1 | 1 | 0 | 1 | 1 | 1 |
    | 1 | 1 | 1 | 1 | 0 | 1 |

13. **Məntiq sxemi nümunəsi 2** - X = (A XOR B) NAND C. İkigirişli XOR çəkin, onun çıxışını və C-ni NAND-a ötürün. NAND-ı başqa sadələşdirilmiş sxemlə əvəz etməyin. A=1, B=0, C=1 üçün XOR=1, X=0 olur.

    ![XOR və NAND sxemi nümunəsi.](cs_diagrams/logic2.png)
    *XOR və NAND sxemi nümunəsi.*

14. **Doğruluq cədvəlindən ifadəyə keçid** - Nümunə: yalnız A=0,B=1 və ya A=1,B=0 olduqda çıxış 1-dir. Hər sətrin şərtini yazın və OR ilə birləşdirin: (NOT A AND B) OR (A AND NOT B). Bu, XOR kimi işləyir, lakin verilmiş ifadə genişləndirilmiş formadadırsa, məhz həmin ifadəni çəkin.

    ![XOR elementinə sadələşdirilmədən genişləndirilmiş ifadənin sxemi.](cs_diagrams/logic3.png)
    *XOR elementinə sadələşdirilmədən genişləndirilmiş ifadənin sxemi.*

15. **İmtahanda sxemin yoxlanması** - Göstərilən elementlərə və giriş/çıxış işarələrinə əməl edin. Düzgün işarələri və inversiya dairələrini, qoşulma nöqtələrində isə qovşaq nöqtələrini çəkin. Doğruluq cədvəlinin hər sətri üçün aralıq qiymətləri izləyin və ifadələrdə mötərizələri qoruyun.
