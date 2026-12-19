import type { Maker } from '../types'
import { getCategory } from '../data/makers'
import { assetUrl } from '../config'
import { useI18n } from '../i18n'
import { en } from '../i18n/en'
import type { TKey } from '../i18n/en'
import { ar } from '../i18n/ar'
import { QR_COLORS } from '../lib/brandColors'
import AthariQr from './AthariQr'

type Props = { url: string; /** What the QR encodes, when different from the printed link. */ qrValue?: string; /** 'menu' prints a menu card. `sample` adds the "not the real menu" line. */ variant?: 'profile' | 'menu'; sample?: boolean } & ({ kind: 'maker'; maker: Maker } | { kind: 'landing'; maker?: undefined })

/** Portrait booth card (about 5:7). All sizes use container units so it scales on screen and in print. */
export default function BoothQrCard(props: Props) {
  const { url } = props
  const { t, tr, lang } = useI18n()
  const other = lang === 'ar' ? en : ar
  const otherLang = lang === 'ar' ? 'en' : 'ar'
  const maker = props.kind === 'maker' ? props.maker : undefined
  const menu = props.variant === 'menu' && !!maker
  const headKey: TKey = menu ? 'qr.menuHeadline' : maker ? 'qr.headline' : 'qr.landingHeadline'
  const saveKey: TKey = menu ? (props.sample ? 'qr.menuSampleLine' : 'qr.menuSaveLine') : maker ? 'qr.saveLine' : 'qr.landingSaveLine'
  const title = menu && maker ? t('qr.menuAlt', { name: tr(maker.name) }) : maker ? t('qr.alt', { name: tr(maker.name) }) : t('qr.landingAlt')

  return (
    <div className="print-area p-4" style={{ containerType: 'inline-size' }}>
      <div
        className="booth-card mx-auto flex w-full flex-col items-center justify-between overflow-hidden text-center"
        style={{
          aspectRatio: '5 / 7',
          background: QR_COLORS.background,
          color: QR_COLORS.text,
          border: `max(1px, 0.5cqw) solid ${QR_COLORS.border}`,
          borderRadius: '4cqw',
          padding: '5cqw 6cqw',
        }}
      >
        <div className="flex items-center justify-center gap-[2cqw]">
          <img src={assetUrl('logo-mark.png')} alt="" width={36} height={40} style={{ height: '8cqw', width: 'auto' }} />
          <span dir="ltr" className="font-display font-bold" style={{ fontSize: '5.4cqw', color: QR_COLORS.modules }}>Athari</span>
          <span lang="ar" dir="rtl" className="font-bold" style={{ fontSize: '5.4cqw', color: QR_COLORS.modules }}>أثري</span>
        </div>

        <div>
          <p className="font-display font-bold leading-tight" style={{ fontSize: '5.4cqw', color: QR_COLORS.modules }}>{t(headKey)}</p>
          <p lang={otherLang} dir={otherLang === 'ar' ? 'rtl' : 'ltr'} className="leading-tight" style={{ fontSize: '3.2cqw', marginTop: '0.6cqw' }}>
            {other[headKey]}
          </p>
        </div>

        <div dir="ltr" style={{ width: '62cqw' }}>
          <AthariQr value={props.qrValue ?? url} title={title} className="block w-full" />
        </div>

        {maker && (
          <div>
            <p className="font-display font-bold leading-tight" style={{ fontSize: '6cqw' }}>{tr(maker.name)}</p>
            <p lang={otherLang} dir={otherLang === 'ar' ? 'rtl' : 'ltr'} style={{ fontSize: '3.6cqw' }}>{maker.name[otherLang]}</p>
            <p style={{ fontSize: '3.2cqw', marginTop: '0.8cqw' }}>
              {tr(maker.area)} · {tr(getCategory(maker.category).label)}
            </p>
          </div>
        )}

        <div
          style={{
            fontSize: props.sample && menu ? '3.4cqw' : '3cqw',
            ...(props.sample && menu ? { border: `max(1px, 0.4cqw) solid ${QR_COLORS.finderCenter}`, borderRadius: '2cqw', padding: '1.2cqw 2.4cqw', fontWeight: 700 } : {}),
          }}
          className="leading-snug"
        >
          <p>{t(saveKey)}</p>
          <p lang={otherLang} dir={otherLang === 'ar' ? 'rtl' : 'ltr'}>{other[saveKey]}</p>
        </div>

        <p dir="ltr" className="break-all" style={{ fontSize: '2.85cqw' }}>{url}</p>

        <p className="font-semibold" style={{ fontSize: '2.8cqw', color: QR_COLORS.modules }}>
          <span dir="ltr">Athari</span> | <span lang="ar" dir="rtl">أثري</span> · {t('qr.region')}
        </p>
      </div>
    </div>
  )
}
