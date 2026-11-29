resources
サイトに置いた素材の、元データから中間成果物のファイル。

images
レガシー拡張子のまま画像編集を行い、編集終了後webpに変換後../images/に置いて使用。
(二重管理を避けるためにwebpは../images/に置いている)

(pre/post)fix
    firefly__   Adobe Fireflyで作成した画像(AI生成)
    unsplash__  Unsplashからダウンロードして利用している画像

    -raw        入手したままの元データ(未加工)
    -edit       編集後のデータ(../images/ の .webp の書き出し元)
    -edit-2x    編集後のうち、高解像度ディスプレイ向けに倍の幅で書き出したもの

../images/ の接頭辞と制作元
    deco__                装飾                          Illustrator + Figma
    img__                 カクテルなどのMenuの画像      Adobe Firefly + Photoshop
    img__                 上記以外(ギャラリーの写真)    Unsplash + Photoshop
    bgi__                 背景                          Unsplash
    logo.svg              ロゴ                          Illustrator + Figma(リサイズ)
    logo_instagram.svg    Instagramのロゴ               Meta Brand Resource Center + Figma(色のみ変更)
    ogp                   OGP画像                       Figma

URL
    logo_instagram.svg            https://www.meta.com/brand/resources/instagram/instagram-brand/
    unsplash__featured-raw.jpg    https://unsplash.com/photos/vexxZA_JNso
    unsplash__table-raw.jpg       https://unsplash.com/photos/EAKuOruLL4c
    unsplash__pouring-raw.jpg     https://unsplash.com/photos/6xyLifyRV70
    unsplash__food-raw.jpg        https://unsplash.com/photos/IetYAspyv5k
    unsplash__bg-raw.jpg          https://unsplash.com/photos/Lwx-q6OdGAc

Squoosh (.webp化)
    Lossy + Quality 80

Adobe Photoshop
    グレースケール化、コントラストの調整、背景からの切り出し。その他サイトテイストに合わないと判断したものや模様、映り込みなどの調整。

Fonts
    ../fonts/ShipporiMinchoB1-Subset.woff2 は、しっぽり明朝B1をサブセット化したもの。
    元のフォント        https://fontdasu.com/shippori-mincho/
    subset-chars.txt    サブセットに含めた文字の一覧。常用漢字などの一覧に、必要になりそうな文字を足したもの。
    ライセンス          ../fonts/ShipporiMinchoB1-Subset-License.md
