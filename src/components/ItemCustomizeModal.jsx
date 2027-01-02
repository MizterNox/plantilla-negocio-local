import { useEffect, useMemo, useState } from 'react'
import { CloseIcon, MinusIcon, PlusIcon, ShoppingBagIcon } from './Icons'

function formatMoney(amount, symbol = 'S/') {
  return `${symbol} ${Number(amount || 0).toFixed(2)}`
}

export default function ItemCustomizeModal({
  item,
  currencySymbol = 'S/',
  onClose,
  onConfirm,
}) {
  const groups = item?.optionGroups || []
  const [selectedByGroup, setSelectedByGroup] = useState({})
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (!item) return
    const defaults = {}
    ;(item.optionGroups || []).forEach((group) => {
      if (group.choices?.[0]) {
        defaults[group.id] = group.choices[0].id
      }
    })
    setSelectedByGroup(defaults)
    setQuantity(1)
  }, [item])

  const selectedChoices = useMemo(() => {
    return groups
      .map((group) => {
        const chosenId = selectedByGroup[group.id]
        const choice =
          group.choices.find((c) => c.id === chosenId) || group.choices[0]
        return choice ? { groupLabel: group.label, ...choice } : null
      })
      .filter(Boolean)
  }, [groups, selectedByGroup])

  if (!item) return null

  const basePrice =
    typeof item.priceValue === 'number'
      ? item.priceValue
      : Number.parseFloat(String(item.price).replace(/[^\d.]/g, '')) || 0

  const extrasTotal = selectedChoices.reduce(
    (sum, choice) => sum + (choice.extra || 0),
    0
  )
  const unitPrice = basePrice + extrasTotal
  const lineTotal = unitPrice * quantity

  function handleAdd() {
    const optionSummary = selectedChoices.map((c) => c.label).join(' · ')
    const key = `${item.id}::${selectedChoices.map((c) => c.id).join('|')}`
    onConfirm({
      key,
      itemId: item.id,
      name: item.name,
      image: item.image,
      alt: item.alt || item.name,
      optionSummary,
      unitPrice,
      quantity,
    })
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Personalizar ${item.name}`}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-dark/65 backdrop-blur-sm p-0 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-bg border border-border text-dark">
        {/* Image Header */}
        <div className="relative aspect-[16/9] bg-surface overflow-hidden">
          <img
            src={item.image}
            alt={item.alt || item.name}
            loading="lazy"
            className="w-full h-full aspect-[16/9] object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar personalización"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-dark/75 hover:bg-dark text-bg inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display font-bold text-2xl text-dark">
              {item.name}
            </h3>
            <span className="font-semibold text-base text-accent tabular-nums whitespace-nowrap pt-1">
              {formatMoney(unitPrice, currencySymbol)}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            {item.description}
          </p>

          {/* Option Groups */}
          <div className="mt-6 space-y-5">
            {groups.map((group) => (
              <div key={group.id}>
                <p className="uppercase tracking-[0.16em] text-[11px] font-semibold text-badge mb-2.5">
                  {group.label}
                </p>
                <div className="space-y-2">
                  {group.choices.map((choice) => {
                    const checked = selectedByGroup[group.id] === choice.id
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() =>
                          setSelectedByGroup((prev) => ({
                            ...prev,
                            [group.id]: choice.id,
                          }))
                        }
                        className={`w-full flex items-center justify-between gap-3 rounded-xl px-4 py-3 border text-left text-sm transition-colors cursor-pointer ${
                          checked
                            ? 'bg-dark text-bg border-dark'
                            : 'bg-surface text-dark border-border hover:border-accent/50'
                        }`}
                      >
                        <span className="font-medium">{choice.label}</span>
                        <span
                          className={`text-xs font-semibold tabular-nums whitespace-nowrap ${
                            checked ? 'text-bg/85' : 'text-muted'
                          }`}
                        >
                          {choice.extra > 0
                            ? `+ ${formatMoney(choice.extra, currencySymbol)}`
                            : 'Incluido'}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Quantity + Confirm */}
          <div className="mt-7 pt-5 border-t border-border flex items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-border bg-surface p-1">
              <button
                type="button"
                aria-label="Disminuir cantidad"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-dark hover:bg-bg transition-colors cursor-pointer"
              >
                <MinusIcon className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Aumentar cantidad"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-dark hover:bg-bg transition-colors cursor-pointer"
              >
                <PlusIcon className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-bg px-5 py-3.5 text-sm font-medium transition-colors cursor-pointer"
            >
              <ShoppingBagIcon className="w-4 h-4 shrink-0" />
              <span>
                Agregar ·{' '}
                <span className="tabular-nums">
                  {formatMoney(lineTotal, currencySymbol)}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
