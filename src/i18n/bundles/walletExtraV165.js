import { expandTo26Locales } from "./_locales26";
// Existing wallet terms and transaction messages, with original semantics preserved.
export const walletExtraV165Bundle = expandTo26Locales({
  "pt-BR": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Cancelado"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Falha ao cancelar saque.",
        "cancel_withdraw": "Cancelar saque",
        "cancel_withdraw_confirm_title": "Cancelar saque",
        "cancel_withdraw_confirm_text": "Deseja realmente cancelar este saque pendente? O valor será devolvido para sua conta.",
        "confirm_cancel_withdraw": "Confirmar cancelamento"
      },
      "withdraw": {
        "insufficient_balance": "Saldo insuficiente."
      },
      "bonus_tc": {
        "title": "Termos e Condições:",
        "line1_prefix": "O depósito mínimo para ativar o cupom é",
        "line1_mid": "e o máximo permitido é",
        "line2_prefix": "O bônus adiciona",
        "line2_suffix": "do depósito ao saldo da sua conta real. Somente sendo permitido o saque do valor depositado+bônus após atingir a movimentação necessária de",
        "line2_end": "o valor do bônus.",
        "line3_prefix": "Você pode realizar o saque do bônus, após o seu volume de negócios líquido atingir",
        "line4": "A corretora tem o direito de alterar os termos do bônus ou encerrar esta promoção a qualquer momento sem aviso prévio.",
        "line5": "O capital depositado sem o uso de bônus pode ser sacado a qualquer momento.",
        "wl_line2": "O bônus adiciona {{pct}}% ({{amount}}) ao saldo promocional da sua conta real.",
        "wl_line3": "O valor depositado com este cupom e o saldo promocional ficam vinculados ao rollover de {{multiple}}x o valor do bônus. Meta: {{target}}.",
        "wl_line4": "Você pode cancelar o bônus quando não houver operações vinculadas em aberto. O cancelamento remove integralmente o saldo promocional ainda existente. O saldo próprio, inclusive o depósito, é preservado.",
        "wl_line5": "Ao clicar em Depositar, você aceita estas condições. A validade do cupom é verificada na criação da solicitação."
      },
      "bonus_terms": {
        "title": "Condições do bônus",
        "general_title": "Informações gerais",
        "general_text": "Os bônus são benefícios que a plataforma disponibiliza aos traders, é de total responsabilidade do trader verificar as condições do bônus no momento do uso. É permitido somente a utilização de 1 cupom por vez.",
        "volume_title": "Volume de negociação",
        "volume_text": "As retiradas do valor depositado com uso de bônus ficam disponíveis sem restrição após o trader atingir a movimentação necessária mínima de acordo com o bônus utilizado.",
        "limits_title": "Limites e cancelamento",
        "limits_text": "Os cupons podem ser limitados por ativação e uso. Caso o valor da conta real fique abaixo do valor utilizado com bônus, automaticamente o cupom será cancelado.",
        "wl_volume_text": "O valor depositado com cupom e o saldo promocional ficam vinculados à meta de movimentação. Operações vencedoras contam o investimento e o lucro; operações perdedoras contam o investimento. Reembolsos não contam para a meta.",
        "wl_limits_text": "Os cupons podem ter limites por usuário, moeda e período. Você pode cancelar o bônus quando não houver operações vinculadas em aberto. O cancelamento remove integralmente o saldo promocional ainda existente e preserva o saldo próprio, inclusive o depósito."
      },
      "common": {
        "cancel": "Cancelar"
      }
    }
  },
  "pt-PT": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Cancelado"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Falha ao cancelar levantamento.",
        "cancel_withdraw": "Cancelar levantamento",
        "cancel_withdraw_confirm_title": "Cancelar levantamento",
        "cancel_withdraw_confirm_text": "Pretende cancelar este levantamento pendente? O valor será devolvido à sua conta.",
        "confirm_cancel_withdraw": "Confirmar cancelamento"
      },
      "withdraw": {
        "insufficient_balance": "Saldo insuficiente."
      },
      "bonus_tc": {
        "title": "Termos e condições:",
        "line1_prefix": "O depósito mínimo para ativar o cupão é",
        "line1_mid": "e o máximo permitido é",
        "line2_prefix": "O bónus adiciona",
        "line2_suffix": "do depósito ao saldo da conta real. O levantamento do valor depositado e do bónus só é permitido após atingir a movimentação necessária de",
        "line2_end": "o valor do bónus.",
        "line3_prefix": "Pode levantar o bónus depois de o volume líquido de negociação atingir",
        "line4": "A corretora tem o direito de alterar os termos do bónus ou terminar esta promoção a qualquer momento sem aviso prévio.",
        "line5": "O capital depositado sem bónus pode ser levantado a qualquer momento.",
        "wl_line2": "O bónus adiciona {{pct}}% ({{amount}}) ao saldo promocional da conta real.",
        "wl_line3": "O valor depositado com este cupão e o saldo promocional ficam sujeitos a um rollover de {{multiple}}x o valor do bónus. Meta: {{target}}.",
        "wl_line4": "Pode cancelar o bónus quando não existirem operações associadas em aberto. O cancelamento remove todo o saldo promocional restante. O saldo próprio, incluindo o depósito, é preservado.",
        "wl_line5": "Ao clicar em Depositar, aceita estas condições. A validade do cupão é verificada na criação do pedido."
      },
      "bonus_terms": {
        "title": "Condições do bónus",
        "general_title": "Informações gerais",
        "general_text": "Os bónus são benefícios disponibilizados pela plataforma aos traders. O trader é responsável por verificar as condições no momento da utilização. Só é permitido um cupão de cada vez.",
        "volume_title": "Volume de negociação",
        "volume_text": "O valor depositado com bónus pode ser levantado sem restrições depois de atingir a movimentação mínima exigida pelo bónus utilizado.",
        "limits_title": "Limites e cancelamento",
        "limits_text": "Os cupões podem ter limites de ativação e utilização. Se o valor da conta real ficar abaixo do montante utilizado com bónus, o cupão será automaticamente cancelado.",
        "wl_volume_text": "O valor depositado com cupão e o saldo promocional ficam sujeitos à meta de movimentação. Operações vencedoras contam o investimento e o lucro; operações perdedoras contam o investimento. Reembolsos não contam para a meta.",
        "wl_limits_text": "Os cupões podem ter limites por utilizador, moeda e período. Pode cancelar o bónus quando não existirem operações associadas em aberto. O cancelamento remove todo o saldo promocional restante e preserva o saldo próprio, incluindo o depósito."
      },
      "common": {
        "cancel": "Cancelar"
      }
    }
  },
  "en-US": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Cancelled"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Unable to cancel withdrawal.",
        "cancel_withdraw": "Cancel withdrawal",
        "cancel_withdraw_confirm_title": "Cancel withdrawal",
        "cancel_withdraw_confirm_text": "Do you really want to cancel this pending withdrawal? The amount will be returned to your account.",
        "confirm_cancel_withdraw": "Confirm cancellation"
      },
      "withdraw": {
        "insufficient_balance": "Insufficient balance."
      },
      "bonus_tc": {
        "title": "Terms and conditions:",
        "line1_prefix": "The minimum deposit to activate the coupon is",
        "line1_mid": "and the maximum allowed is",
        "line2_prefix": "The bonus adds",
        "line2_suffix": "of the deposit to your real account balance. Withdrawal of the deposited amount plus bonus is only permitted after reaching a required trading volume of",
        "line2_end": "the bonus amount.",
        "line3_prefix": "You may withdraw the bonus once your net trading volume reaches",
        "line4": "The broker reserves the right to change the bonus terms or end this promotion at any time without prior notice.",
        "line5": "Capital deposited without a bonus may be withdrawn at any time.",
        "wl_line2": "The bonus adds {{pct}}% ({{amount}}) to your real account’s promotional balance.",
        "wl_line3": "The amount deposited with this coupon and the promotional balance are subject to a rollover of {{multiple}}x the bonus amount. Target: {{target}}.",
        "wl_line4": "You may cancel the bonus when there are no open linked trades. Cancellation removes the entire remaining promotional balance. Your own funds, including the deposit, are preserved.",
        "wl_line5": "By clicking Deposit, you accept these conditions. Coupon validity is checked when the request is created."
      },
      "bonus_terms": {
        "title": "Bonus conditions",
        "general_title": "General information",
        "general_text": "Bonuses are benefits offered by the platform to traders. Traders are responsible for checking the bonus conditions when using them. Only one coupon may be used at a time.",
        "volume_title": "Trading volume",
        "volume_text": "Withdrawals of funds deposited using a bonus become unrestricted once the trader reaches the minimum required trading volume for that bonus.",
        "limits_title": "Limits and cancellation",
        "limits_text": "Coupons may have activation and usage limits. If the real account balance falls below the amount used with the bonus, the coupon will be cancelled automatically.",
        "wl_volume_text": "The amount deposited with a coupon and the promotional balance are subject to the trading-volume target. Winning trades count the stake and profit; losing trades count the stake. Refunds do not count towards the target.",
        "wl_limits_text": "Coupons may have limits per user, currency and period. You may cancel the bonus when there are no open linked trades. Cancellation removes the entire remaining promotional balance and preserves your own funds, including the deposit."
      },
      "common": {
        "cancel": "Cancel"
      }
    }
  },
  "es-ES": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Cancelado"
        }
      },
      "history": {
        "cancel_withdraw_failed": "No se pudo cancelar el retiro.",
        "cancel_withdraw": "Cancelar retiro",
        "cancel_withdraw_confirm_title": "Cancelar retiro",
        "cancel_withdraw_confirm_text": "¿Realmente deseas cancelar este retiro pendiente? El importe se devolverá a tu cuenta.",
        "confirm_cancel_withdraw": "Confirmar cancelación"
      },
      "withdraw": {
        "insufficient_balance": "Saldo insuficiente."
      },
      "bonus_tc": {
        "title": "Términos y condiciones:",
        "line1_prefix": "El depósito mínimo para activar el cupón es",
        "line1_mid": "y el máximo permitido es",
        "line2_prefix": "El bono añade",
        "line2_suffix": "del depósito al saldo de tu cuenta real. Solo se permite retirar el depósito más el bono tras alcanzar un volumen de negociación de",
        "line2_end": "el importe del bono.",
        "line3_prefix": "Puedes retirar el bono cuando tu volumen neto de negociación alcance",
        "line4": "La entidad se reserva el derecho de modificar las condiciones del bono o finalizar la promoción en cualquier momento sin previo aviso.",
        "line5": "El capital depositado sin bono puede retirarse en cualquier momento.",
        "wl_line2": "El bono añade un {{pct}}% ({{amount}}) al saldo promocional de tu cuenta real.",
        "wl_line3": "El importe depositado con este cupón y el saldo promocional están sujetos a un rollover de {{multiple}} veces el importe del bono. Objetivo: {{target}}.",
        "wl_line4": "Puedes cancelar el bono cuando no haya operaciones vinculadas abiertas. La cancelación elimina todo el saldo promocional restante. Tus fondos propios, incluido el depósito, se conservan.",
        "wl_line5": "Al pulsar Depositar, aceptas estas condiciones. La validez del cupón se comprueba al crear la solicitud."
      },
      "bonus_terms": {
        "title": "Condiciones del bono",
        "general_title": "Información general",
        "general_text": "Los bonos son beneficios ofrecidos por la plataforma. El operador debe comprobar las condiciones del bono al utilizarlo. Solo se permite un cupón a la vez.",
        "volume_title": "Volumen de negociación",
        "volume_text": "Los fondos depositados con un bono pueden retirarse sin restricciones una vez alcanzado el volumen mínimo exigido para ese bono.",
        "limits_title": "Límites y cancelación",
        "limits_text": "Los cupones pueden tener límites de activación y uso. Si el saldo de la cuenta real cae por debajo del importe utilizado con el bono, el cupón se cancela automáticamente.",
        "wl_volume_text": "El importe depositado con un cupón y el saldo promocional están sujetos al objetivo de volumen. Las operaciones ganadoras cuentan la inversión y el beneficio; las perdedoras cuentan la inversión. Los reembolsos no cuentan.",
        "wl_limits_text": "Los cupones pueden tener límites por usuario, moneda y periodo. Puedes cancelar el bono cuando no haya operaciones vinculadas abiertas. La cancelación elimina todo el saldo promocional restante y conserva tus fondos propios, incluido el depósito."
      },
      "common": {
        "cancel": "Cancelar"
      }
    }
  },
  "fr-FR": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Annulé"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Impossible d’annuler le retrait.",
        "cancel_withdraw": "Annuler le retrait",
        "cancel_withdraw_confirm_title": "Annuler le retrait",
        "cancel_withdraw_confirm_text": "Voulez-vous vraiment annuler ce retrait en attente ? Le montant sera reversé sur votre compte.",
        "confirm_cancel_withdraw": "Confirmer l’annulation"
      },
      "withdraw": {
        "insufficient_balance": "Solde insuffisant."
      },
      "bonus_tc": {
        "title": "Conditions générales :",
        "line1_prefix": "Le dépôt minimum pour activer le coupon est de",
        "line1_mid": "et le maximum autorisé est de",
        "line2_prefix": "Le bonus ajoute",
        "line2_suffix": "du dépôt au solde de votre compte réel. Le retrait du dépôt et du bonus n’est autorisé qu’après un volume de trading de",
        "line2_end": "le montant du bonus.",
        "line3_prefix": "Vous pouvez retirer le bonus lorsque votre volume net de trading atteint",
        "line4": "Le courtier se réserve le droit de modifier les conditions du bonus ou de mettre fin à la promotion à tout moment sans préavis.",
        "line5": "Les fonds déposés sans bonus peuvent être retirés à tout moment.",
        "wl_line2": "Le bonus ajoute {{pct}} % ({{amount}}) au solde promotionnel de votre compte réel.",
        "wl_line3": "Le dépôt effectué avec ce coupon et le solde promotionnel sont soumis à un rollover de {{multiple}} fois le montant du bonus. Objectif : {{target}}.",
        "wl_line4": "Vous pouvez annuler le bonus si aucune opération liée n’est ouverte. L’annulation supprime tout le solde promotionnel restant. Vos fonds propres, y compris le dépôt, sont préservés.",
        "wl_line5": "En cliquant sur Déposer, vous acceptez ces conditions. La validité du coupon est vérifiée lors de la création de la demande."
      },
      "bonus_terms": {
        "title": "Conditions du bonus",
        "general_title": "Informations générales",
        "general_text": "Les bonus sont des avantages proposés par la plateforme. Le trader est responsable de vérifier les conditions du bonus lors de son utilisation. Un seul coupon peut être utilisé à la fois.",
        "volume_title": "Volume de trading",
        "volume_text": "Les fonds déposés avec un bonus peuvent être retirés sans restriction une fois le volume minimum requis atteint.",
        "limits_title": "Limites et annulation",
        "limits_text": "Les coupons peuvent être soumis à des limites d’activation et d’utilisation. Si le solde du compte réel descend sous le montant utilisé avec le bonus, le coupon est automatiquement annulé.",
        "wl_volume_text": "Le dépôt avec coupon et le solde promotionnel sont soumis à l’objectif de volume. Les opérations gagnantes comptent la mise et le bénéfice ; les perdantes comptent la mise. Les remboursements ne comptent pas.",
        "wl_limits_text": "Les coupons peuvent avoir des limites par utilisateur, devise et période. Vous pouvez annuler le bonus si aucune opération liée n’est ouverte. L’annulation supprime tout le solde promotionnel restant et préserve vos fonds propres, y compris le dépôt."
      },
      "common": {
        "cancel": "Annuler"
      }
    }
  },
  "de-DE": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Storniert"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Auszahlung konnte nicht storniert werden.",
        "cancel_withdraw": "Auszahlung stornieren",
        "cancel_withdraw_confirm_title": "Auszahlung stornieren",
        "cancel_withdraw_confirm_text": "Möchten Sie diese ausstehende Auszahlung wirklich stornieren? Der Betrag wird Ihrem Konto wieder gutgeschrieben.",
        "confirm_cancel_withdraw": "Stornierung bestätigen"
      },
      "withdraw": {
        "insufficient_balance": "Unzureichendes Guthaben."
      },
      "bonus_tc": {
        "title": "Geschäftsbedingungen:",
        "line1_prefix": "Die Mindesteinzahlung zur Aktivierung des Gutscheins beträgt",
        "line1_mid": "und der zulässige Höchstbetrag beträgt",
        "line2_prefix": "Der Bonus fügt",
        "line2_suffix": "der Einzahlung dem Guthaben Ihres Echtgeldkontos hinzu. Die Auszahlung von Einzahlung und Bonus ist erst nach einem erforderlichen Handelsvolumen von",
        "line2_end": "dem Bonusbetrag möglich.",
        "line3_prefix": "Sie können den Bonus auszahlen, sobald Ihr Nettohandelsvolumen folgenden Wert erreicht",
        "line4": "Der Broker behält sich das Recht vor, die Bonusbedingungen jederzeit ohne Vorankündigung zu ändern oder die Aktion zu beenden.",
        "line5": "Ohne Bonus eingezahltes Kapital kann jederzeit ausgezahlt werden.",
        "wl_line2": "Der Bonus fügt dem Aktionsguthaben Ihres Echtgeldkontos {{pct}} % ({{amount}}) hinzu.",
        "wl_line3": "Die Einzahlung mit diesem Gutschein und das Aktionsguthaben unterliegen einer Umsatzanforderung von {{multiple}}x des Bonusbetrags. Ziel: {{target}}.",
        "wl_line4": "Sie können den Bonus stornieren, wenn keine verknüpften Geschäfte offen sind. Die Stornierung entfernt das gesamte verbleibende Aktionsguthaben. Eigene Mittel einschließlich der Einzahlung bleiben erhalten.",
        "wl_line5": "Mit einem Klick auf Einzahlen akzeptieren Sie diese Bedingungen. Die Gültigkeit des Gutscheins wird bei Erstellung der Anfrage geprüft."
      },
      "bonus_terms": {
        "title": "Bonusbedingungen",
        "general_title": "Allgemeine Informationen",
        "general_text": "Boni sind Vorteile, die die Plattform Händlern anbietet. Händler sind dafür verantwortlich, die Bedingungen bei der Nutzung zu prüfen. Es kann jeweils nur ein Gutschein verwendet werden.",
        "volume_title": "Handelsvolumen",
        "volume_text": "Mit einem Bonus eingezahlte Beträge können ohne Einschränkung ausgezahlt werden, sobald das erforderliche Mindesthandelsvolumen erreicht ist.",
        "limits_title": "Limits und Stornierung",
        "limits_text": "Für Gutscheine können Aktivierungs- und Nutzungslimits gelten. Fällt das Echtgeldguthaben unter den mit dem Bonus verwendeten Betrag, wird der Gutschein automatisch storniert.",
        "wl_volume_text": "Die Einzahlung mit Gutschein und das Aktionsguthaben unterliegen dem Umsatzziel. Gewinntrades zählen Einsatz und Gewinn; Verlusttrades zählen den Einsatz. Erstattungen zählen nicht.",
        "wl_limits_text": "Für Gutscheine können Limits je Nutzer, Währung und Zeitraum gelten. Sie können den Bonus stornieren, wenn keine verknüpften Geschäfte offen sind. Die Stornierung entfernt das gesamte verbleibende Aktionsguthaben und erhält eigene Mittel einschließlich der Einzahlung."
      },
      "common": {
        "cancel": "Stornieren"
      }
    }
  },
  "it-IT": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Annullato"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Impossibile annullare il prelievo.",
        "cancel_withdraw": "Annulla prelievo",
        "cancel_withdraw_confirm_title": "Annulla prelievo",
        "cancel_withdraw_confirm_text": "Vuoi davvero annullare questo prelievo in sospeso? L’importo sarà restituito al tuo conto.",
        "confirm_cancel_withdraw": "Conferma annullamento"
      },
      "withdraw": {
        "insufficient_balance": "Saldo insufficiente."
      },
      "bonus_tc": {
        "title": "Termini e condizioni:",
        "line1_prefix": "Il deposito minimo per attivare il coupon è",
        "line1_mid": "e il massimo consentito è",
        "line2_prefix": "Il bonus aggiunge",
        "line2_suffix": "del deposito al saldo del conto reale. Il prelievo del deposito più il bonus è consentito solo dopo aver raggiunto un volume di trading pari a",
        "line2_end": "l’importo del bonus.",
        "line3_prefix": "Puoi prelevare il bonus quando il volume netto di trading raggiunge",
        "line4": "Il broker si riserva il diritto di modificare i termini del bonus o terminare la promozione in qualsiasi momento senza preavviso.",
        "line5": "Il capitale depositato senza bonus può essere prelevato in qualsiasi momento.",
        "wl_line2": "Il bonus aggiunge il {{pct}}% ({{amount}}) al saldo promozionale del conto reale.",
        "wl_line3": "L’importo depositato con questo coupon e il saldo promozionale sono soggetti a un rollover di {{multiple}} volte l’importo del bonus. Obiettivo: {{target}}.",
        "wl_line4": "Puoi annullare il bonus quando non ci sono operazioni collegate aperte. L’annullamento rimuove tutto il saldo promozionale residuo. I tuoi fondi, incluso il deposito, sono preservati.",
        "wl_line5": "Facendo clic su Deposita, accetti queste condizioni. La validità del coupon viene verificata alla creazione della richiesta."
      },
      "bonus_terms": {
        "title": "Condizioni del bonus",
        "general_title": "Informazioni generali",
        "general_text": "I bonus sono vantaggi offerti dalla piattaforma ai trader. Il trader è responsabile della verifica delle condizioni al momento dell’utilizzo. È consentito un solo coupon alla volta.",
        "volume_title": "Volume di trading",
        "volume_text": "I fondi depositati con un bonus possono essere prelevati senza restrizioni dopo aver raggiunto il volume minimo richiesto dal bonus.",
        "limits_title": "Limiti e annullamento",
        "limits_text": "I coupon possono avere limiti di attivazione e utilizzo. Se il saldo reale scende sotto l’importo utilizzato con il bonus, il coupon viene annullato automaticamente.",
        "wl_volume_text": "Il deposito con coupon e il saldo promozionale sono soggetti all’obiettivo di volume. Le operazioni vincenti contano investimento e profitto; quelle perdenti contano l’investimento. I rimborsi non contano.",
        "wl_limits_text": "I coupon possono avere limiti per utente, valuta e periodo. Puoi annullare il bonus quando non ci sono operazioni collegate aperte. L’annullamento rimuove tutto il saldo promozionale residuo e preserva i tuoi fondi, incluso il deposito."
      },
      "common": {
        "cancel": "Annulla"
      }
    }
  },
  "ar-AE": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "ملغى"
        }
      },
      "history": {
        "cancel_withdraw_failed": "تعذر إلغاء السحب.",
        "cancel_withdraw": "إلغاء السحب",
        "cancel_withdraw_confirm_title": "إلغاء السحب",
        "cancel_withdraw_confirm_text": "هل تريد حقًا إلغاء طلب السحب المعلق؟ سيُعاد المبلغ إلى حسابك.",
        "confirm_cancel_withdraw": "تأكيد الإلغاء"
      },
      "withdraw": {
        "insufficient_balance": "الرصيد غير كافٍ."
      },
      "bonus_tc": {
        "title": "الشروط والأحكام:",
        "line1_prefix": "الحد الأدنى للإيداع لتفعيل القسيمة هو",
        "line1_mid": "والحد الأقصى المسموح به هو",
        "line2_prefix": "تضيف المكافأة",
        "line2_suffix": "من الإيداع إلى رصيد حسابك الحقيقي. لا يُسمح بسحب الإيداع والمكافأة إلا بعد بلوغ حجم تداول مطلوب قدره",
        "line2_end": "قيمة المكافأة.",
        "line3_prefix": "يمكنك سحب المكافأة بعد أن يصل صافي حجم تداولك إلى",
        "line4": "يحتفظ الوسيط بحق تغيير شروط المكافأة أو إنهاء العرض في أي وقت دون إشعار مسبق.",
        "line5": "يمكن سحب رأس المال المودع دون مكافأة في أي وقت.",
        "wl_line2": "تضيف المكافأة {{pct}}% ({{amount}}) إلى الرصيد الترويجي لحسابك الحقيقي.",
        "wl_line3": "يخضع المبلغ المودع بهذه القسيمة والرصيد الترويجي لمتطلب تداول يعادل {{multiple}} مرة من قيمة المكافأة. الهدف: {{target}}.",
        "wl_line4": "يمكنك إلغاء المكافأة إذا لم تكن هناك عمليات مرتبطة مفتوحة. يزيل الإلغاء كامل الرصيد الترويجي المتبقي. تُحفظ أموالك الخاصة بما فيها الإيداع.",
        "wl_line5": "بالنقر على إيداع، فإنك توافق على هذه الشروط. يتم التحقق من صلاحية القسيمة عند إنشاء الطلب."
      },
      "bonus_terms": {
        "title": "شروط المكافأة",
        "general_title": "معلومات عامة",
        "general_text": "المكافآت مزايا تقدمها المنصة للمتداولين. يتحمل المتداول مسؤولية التحقق من الشروط عند الاستخدام. يُسمح بقسيمة واحدة في كل مرة.",
        "volume_title": "حجم التداول",
        "volume_text": "تصبح الأموال المودعة مع مكافأة قابلة للسحب دون قيود بعد بلوغ الحد الأدنى المطلوب لحجم التداول الخاص بالمكافأة.",
        "limits_title": "الحدود والإلغاء",
        "limits_text": "قد تخضع القسائم لحدود التفعيل والاستخدام. إذا انخفض رصيد الحساب الحقيقي عن المبلغ المستخدم مع المكافأة، تُلغى القسيمة تلقائيًا.",
        "wl_volume_text": "يخضع الإيداع بالقسيمة والرصيد الترويجي لهدف حجم التداول. تُحتسب قيمة الاستثمار والربح في العمليات الرابحة، وقيمة الاستثمار في الخاسرة. لا تُحتسب المبالغ المستردة.",
        "wl_limits_text": "قد تخضع القسائم لحدود حسب المستخدم والعملة والفترة. يمكنك إلغاء المكافأة إذا لم توجد عمليات مرتبطة مفتوحة. يزيل الإلغاء كامل الرصيد الترويجي المتبقي ويحفظ أموالك الخاصة بما فيها الإيداع."
      },
      "common": {
        "cancel": "إلغاء"
      }
    }
  },
  "hi-IN": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "रद्द"
        }
      },
      "history": {
        "cancel_withdraw_failed": "निकासी रद्द नहीं हो सकी।",
        "cancel_withdraw": "निकासी रद्द करें",
        "cancel_withdraw_confirm_title": "निकासी रद्द करें",
        "cancel_withdraw_confirm_text": "क्या आप वाकई इस लंबित निकासी को रद्द करना चाहते हैं? राशि आपके खाते में वापस कर दी जाएगी।",
        "confirm_cancel_withdraw": "रद्दीकरण की पुष्टि करें"
      },
      "withdraw": {
        "insufficient_balance": "अपर्याप्त शेष राशि।"
      },
      "bonus_tc": {
        "title": "नियम और शर्तें:",
        "line1_prefix": "कूपन सक्रिय करने के लिए न्यूनतम जमा है",
        "line1_mid": "और अधिकतम अनुमत राशि है",
        "line2_prefix": "बोनस जोड़ता है",
        "line2_suffix": "जमा राशि का हिस्सा आपके वास्तविक खाते के शेष में। जमा और बोनस की निकासी केवल आवश्यक ट्रेडिंग वॉल्यूम पूरा करने के बाद अनुमत है, जो है",
        "line2_end": "बोनस राशि का गुना।",
        "line3_prefix": "बोनस की निकासी तब कर सकते हैं जब आपका शुद्ध ट्रेडिंग वॉल्यूम पहुँच जाए",
        "line4": "ब्रोकर बिना पूर्व सूचना किसी भी समय बोनस की शर्तें बदलने या प्रचार समाप्त करने का अधिकार रखता है।",
        "line5": "बिना बोनस जमा पूंजी किसी भी समय निकाली जा सकती है।",
        "wl_line2": "बोनस आपके वास्तविक खाते के प्रचारात्मक शेष में {{pct}}% ({{amount}}) जोड़ता है।",
        "wl_line3": "इस कूपन से जमा राशि और प्रचारात्मक शेष पर बोनस राशि का {{multiple}} गुना रोलओवर लागू है। लक्ष्य: {{target}}।",
        "wl_line4": "कोई संबंधित खुला ट्रेड न होने पर बोनस रद्द कर सकते हैं। रद्द करने से शेष पूरा प्रचारात्मक बैलेंस हट जाता है। जमा सहित आपका अपना धन सुरक्षित रहता है।",
        "wl_line5": "जमा करें पर क्लिक करके आप इन शर्तों को स्वीकार करते हैं। अनुरोध बनाते समय कूपन की वैधता जाँची जाती है।"
      },
      "bonus_terms": {
        "title": "बोनस की शर्तें",
        "general_title": "सामान्य जानकारी",
        "general_text": "बोनस प्लेटफ़ॉर्म द्वारा ट्रेडरों को दिए जाने वाले लाभ हैं। उपयोग के समय शर्तें जाँचना ट्रेडर की जिम्मेदारी है। एक बार में केवल एक कूपन उपयोग किया जा सकता है।",
        "volume_title": "ट्रेडिंग वॉल्यूम",
        "volume_text": "बोनस के साथ जमा धन की निकासी उस बोनस का न्यूनतम आवश्यक ट्रेडिंग वॉल्यूम पूरा करने के बाद बिना प्रतिबंध उपलब्ध होती है।",
        "limits_title": "सीमाएँ और रद्दीकरण",
        "limits_text": "कूपन पर सक्रियण और उपयोग की सीमाएँ हो सकती हैं। वास्तविक खाते का शेष बोनस के साथ उपयोग की गई राशि से कम होने पर कूपन स्वतः रद्द हो जाता है।",
        "wl_volume_text": "कूपन के साथ जमा और प्रचारात्मक शेष ट्रेडिंग वॉल्यूम लक्ष्य के अधीन हैं। जीत वाले ट्रेड में निवेश और लाभ गिने जाते हैं; हार वाले ट्रेड में निवेश। रिफंड लक्ष्य में नहीं गिने जाते।",
        "wl_limits_text": "कूपन पर उपयोगकर्ता, मुद्रा और अवधि के अनुसार सीमाएँ हो सकती हैं। कोई संबंधित खुला ट्रेड न होने पर बोनस रद्द कर सकते हैं। रद्द करने से शेष पूरा प्रचारात्मक बैलेंस हटता है और जमा सहित अपना धन सुरक्षित रहता है।"
      },
      "common": {
        "cancel": "रद्द करें"
      }
    }
  },
  "id-ID": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Dibatalkan"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Tidak dapat membatalkan penarikan.",
        "cancel_withdraw": "Batalkan penarikan",
        "cancel_withdraw_confirm_title": "Batalkan penarikan",
        "cancel_withdraw_confirm_text": "Apakah Anda benar-benar ingin membatalkan penarikan yang tertunda ini? Dana akan dikembalikan ke akun Anda.",
        "confirm_cancel_withdraw": "Konfirmasi pembatalan"
      },
      "withdraw": {
        "insufficient_balance": "Saldo tidak mencukupi."
      },
      "bonus_tc": {
        "title": "Syarat dan ketentuan:",
        "line1_prefix": "Setoran minimum untuk mengaktifkan kupon adalah",
        "line1_mid": "dan maksimum yang diperbolehkan adalah",
        "line2_prefix": "Bonus menambahkan",
        "line2_suffix": "dari setoran ke saldo akun riil. Penarikan setoran dan bonus hanya diizinkan setelah mencapai volume perdagangan yang diperlukan sebesar",
        "line2_end": "jumlah bonus.",
        "line3_prefix": "Anda dapat menarik bonus setelah volume perdagangan bersih mencapai",
        "line4": "Broker berhak mengubah ketentuan bonus atau mengakhiri promosi kapan saja tanpa pemberitahuan sebelumnya.",
        "line5": "Modal yang disetor tanpa bonus dapat ditarik kapan saja.",
        "wl_line2": "Bonus menambahkan {{pct}}% ({{amount}}) ke saldo promosi akun riil Anda.",
        "wl_line3": "Jumlah yang disetor dengan kupon ini dan saldo promosi tunduk pada rollover {{multiple}} kali jumlah bonus. Target: {{target}}.",
        "wl_line4": "Anda dapat membatalkan bonus jika tidak ada transaksi terkait yang masih terbuka. Pembatalan menghapus seluruh saldo promosi yang tersisa. Dana Anda sendiri, termasuk setoran, dipertahankan.",
        "wl_line5": "Dengan mengeklik Setor, Anda menyetujui ketentuan ini. Validitas kupon diperiksa saat permintaan dibuat."
      },
      "bonus_terms": {
        "title": "Ketentuan bonus",
        "general_title": "Informasi umum",
        "general_text": "Bonus adalah manfaat yang ditawarkan platform kepada trader. Trader bertanggung jawab memeriksa ketentuan saat menggunakan bonus. Hanya satu kupon dapat digunakan pada satu waktu.",
        "volume_title": "Volume perdagangan",
        "volume_text": "Dana yang disetor menggunakan bonus dapat ditarik tanpa batasan setelah volume minimum yang diperlukan untuk bonus tersebut tercapai.",
        "limits_title": "Batas dan pembatalan",
        "limits_text": "Kupon dapat memiliki batas aktivasi dan penggunaan. Jika saldo akun riil turun di bawah jumlah yang digunakan dengan bonus, kupon otomatis dibatalkan.",
        "wl_volume_text": "Setoran dengan kupon dan saldo promosi tunduk pada target volume. Transaksi menang menghitung investasi dan keuntungan; transaksi kalah menghitung investasi. Pengembalian dana tidak dihitung.",
        "wl_limits_text": "Kupon dapat memiliki batas per pengguna, mata uang dan periode. Anda dapat membatalkan bonus jika tidak ada transaksi terkait yang terbuka. Pembatalan menghapus seluruh saldo promosi tersisa dan mempertahankan dana Anda, termasuk setoran."
      },
      "common": {
        "cancel": "Batalkan"
      }
    }
  },
  "fil-PH": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Kinansela"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Hindi makansela ang withdrawal.",
        "cancel_withdraw": "Kanselahin ang withdrawal",
        "cancel_withdraw_confirm_title": "Kanselahin ang withdrawal",
        "cancel_withdraw_confirm_text": "Gusto mo bang kanselahin ang nakabinbing withdrawal na ito? Ibabalik ang halaga sa iyong account.",
        "confirm_cancel_withdraw": "Kumpirmahin ang pagkansela"
      },
      "withdraw": {
        "insufficient_balance": "Hindi sapat ang balance."
      },
      "bonus_tc": {
        "title": "Mga tuntunin at kondisyon:",
        "line1_prefix": "Ang minimum na deposit para ma-activate ang coupon ay",
        "line1_mid": "at ang maximum na pinapayagan ay",
        "line2_prefix": "Ang bonus ay nagdaragdag ng",
        "line2_suffix": "ng deposit sa balance ng real account. Pinapayagan lamang ang withdrawal ng deposit at bonus matapos maabot ang kinakailangang trading volume na",
        "line2_end": "ang halaga ng bonus.",
        "line3_prefix": "Maaari mong i-withdraw ang bonus kapag ang net trading volume ay umabot sa",
        "line4": "May karapatan ang broker na baguhin ang mga tuntunin ng bonus o tapusin ang promo anumang oras nang walang paunang abiso.",
        "line5": "Ang kapital na idineposito nang walang bonus ay maaaring i-withdraw anumang oras.",
        "wl_line2": "Ang bonus ay nagdaragdag ng {{pct}}% ({{amount}}) sa promotional balance ng real account.",
        "wl_line3": "Ang deposit gamit ang coupon at ang promotional balance ay nakatali sa rollover na {{multiple}}x ng halaga ng bonus. Target: {{target}}.",
        "wl_line4": "Maaari mong kanselahin ang bonus kapag walang bukas na kaugnay na trade. Aalisin ng pagkansela ang buong natitirang promotional balance. Mananatili ang sarili mong pondo, kasama ang deposit.",
        "wl_line5": "Sa pag-click sa Deposit, tinatanggap mo ang mga kondisyong ito. Sinusuri ang bisa ng coupon kapag ginawa ang request."
      },
      "bonus_terms": {
        "title": "Mga kondisyon ng bonus",
        "general_title": "Pangkalahatang impormasyon",
        "general_text": "Ang mga bonus ay benepisyong iniaalok ng platform sa mga trader. Responsibilidad ng trader na suriin ang mga kondisyon sa paggamit. Isang coupon lamang ang maaaring gamitin sa bawat pagkakataon.",
        "volume_title": "Trading volume",
        "volume_text": "Ang mga deposit na ginamitan ng bonus ay maaaring i-withdraw nang walang restriksyon matapos maabot ang minimum na kinakailangang trading volume.",
        "limits_title": "Mga limitasyon at pagkansela",
        "limits_text": "Maaaring may limitasyon sa activation at paggamit ang coupon. Kung mas mababa ang real account balance kaysa sa halagang ginamit sa bonus, awtomatikong makakansela ang coupon.",
        "wl_volume_text": "Ang deposit gamit ang coupon at promotional balance ay nakatali sa target na trading volume. Sa panalong trade, binibilang ang investment at profit; sa talong trade, ang investment. Hindi binibilang ang mga refund.",
        "wl_limits_text": "Maaaring may limitasyon ang coupon ayon sa user, currency at panahon. Maaaring kanselahin ang bonus kapag walang bukas na kaugnay na trade. Aalisin ang natitirang promotional balance at mapapanatili ang sariling pondo, kasama ang deposit."
      },
      "common": {
        "cancel": "Kanselahin"
      }
    }
  },
  "ms-MY": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Dibatalkan"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Tidak dapat membatalkan pengeluaran.",
        "cancel_withdraw": "Batalkan pengeluaran",
        "cancel_withdraw_confirm_title": "Batalkan pengeluaran",
        "cancel_withdraw_confirm_text": "Adakah anda benar-benar mahu membatalkan pengeluaran tertunda ini? Amaun akan dikembalikan ke akaun anda.",
        "confirm_cancel_withdraw": "Sahkan pembatalan"
      },
      "withdraw": {
        "insufficient_balance": "Baki tidak mencukupi."
      },
      "bonus_tc": {
        "title": "Terma dan syarat:",
        "line1_prefix": "Deposit minimum untuk mengaktifkan kupon ialah",
        "line1_mid": "dan maksimum yang dibenarkan ialah",
        "line2_prefix": "Bonus menambah",
        "line2_suffix": "daripada deposit kepada baki akaun sebenar. Pengeluaran deposit dan bonus hanya dibenarkan setelah mencapai volum dagangan yang diperlukan sebanyak",
        "line2_end": "jumlah bonus.",
        "line3_prefix": "Anda boleh mengeluarkan bonus apabila volum dagangan bersih mencapai",
        "line4": "Broker berhak mengubah terma bonus atau menamatkan promosi pada bila-bila masa tanpa notis awal.",
        "line5": "Modal yang didepositkan tanpa bonus boleh dikeluarkan pada bila-bila masa.",
        "wl_line2": "Bonus menambah {{pct}}% ({{amount}}) kepada baki promosi akaun sebenar anda.",
        "wl_line3": "Amaun deposit dengan kupon ini dan baki promosi tertakluk pada rollover {{multiple}} kali amaun bonus. Sasaran: {{target}}.",
        "wl_line4": "Anda boleh membatalkan bonus apabila tiada dagangan berkaitan yang masih terbuka. Pembatalan menghapuskan semua baki promosi yang tinggal. Dana sendiri, termasuk deposit, dikekalkan.",
        "wl_line5": "Dengan mengklik Deposit, anda menerima syarat ini. Kesahan kupon disemak ketika permintaan dibuat."
      },
      "bonus_terms": {
        "title": "Syarat bonus",
        "general_title": "Maklumat umum",
        "general_text": "Bonus ialah manfaat yang ditawarkan platform kepada pedagang. Pedagang bertanggungjawab menyemak syarat semasa penggunaan. Hanya satu kupon boleh digunakan pada satu masa.",
        "volume_title": "Volum dagangan",
        "volume_text": "Dana yang didepositkan dengan bonus boleh dikeluarkan tanpa sekatan selepas volum minimum yang diperlukan untuk bonus itu dicapai.",
        "limits_title": "Had dan pembatalan",
        "limits_text": "Kupon mungkin mempunyai had pengaktifan dan penggunaan. Jika baki akaun sebenar jatuh di bawah amaun yang digunakan dengan bonus, kupon dibatalkan secara automatik.",
        "wl_volume_text": "Deposit dengan kupon dan baki promosi tertakluk pada sasaran volum dagangan. Dagangan menang mengira pelaburan dan keuntungan; dagangan rugi mengira pelaburan. Bayaran balik tidak dikira.",
        "wl_limits_text": "Kupon mungkin mempunyai had mengikut pengguna, mata wang dan tempoh. Anda boleh membatalkan bonus jika tiada dagangan berkaitan terbuka. Pembatalan menghapuskan semua baki promosi yang tinggal dan mengekalkan dana sendiri termasuk deposit."
      },
      "common": {
        "cancel": "Batal"
      }
    }
  },
  "th-TH": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "ยกเลิกแล้ว"
        }
      },
      "history": {
        "cancel_withdraw_failed": "ไม่สามารถยกเลิกการถอนเงินได้",
        "cancel_withdraw": "ยกเลิกการถอนเงิน",
        "cancel_withdraw_confirm_title": "ยกเลิกการถอนเงิน",
        "cancel_withdraw_confirm_text": "คุณต้องการยกเลิกการถอนเงินที่รอดำเนินการนี้จริงหรือไม่? เงินจะถูกคืนเข้าบัญชีของคุณ",
        "confirm_cancel_withdraw": "ยืนยันการยกเลิก"
      },
      "withdraw": {
        "insufficient_balance": "ยอดเงินไม่เพียงพอ"
      },
      "bonus_tc": {
        "title": "ข้อกำหนดและเงื่อนไข:",
        "line1_prefix": "เงินฝากขั้นต่ำสำหรับเปิดใช้คูปองคือ",
        "line1_mid": "และสูงสุดที่อนุญาตคือ",
        "line2_prefix": "โบนัสจะเพิ่ม",
        "line2_suffix": "ของเงินฝากเข้าสู่ยอดบัญชีจริง การถอนเงินฝากพร้อมโบนัสจะทำได้เมื่อมียอดเทรดตามที่กำหนดเท่ากับ",
        "line2_end": "มูลค่าโบนัส",
        "line3_prefix": "คุณสามารถถอนโบนัสได้เมื่อปริมาณเทรดสุทธิถึง",
        "line4": "โบรกเกอร์ขอสงวนสิทธิ์ในการเปลี่ยนเงื่อนไขโบนัสหรือยุติโปรโมชันได้ทุกเมื่อโดยไม่ต้องแจ้งล่วงหน้า",
        "line5": "เงินทุนที่ฝากโดยไม่ใช้โบนัสสามารถถอนได้ทุกเมื่อ",
        "wl_line2": "โบนัสจะเพิ่ม {{pct}}% ({{amount}}) เข้าสู่ยอดโปรโมชันของบัญชีจริง",
        "wl_line3": "เงินที่ฝากด้วยคูปองนี้และยอดโปรโมชันอยู่ภายใต้ยอดเทรด {{multiple}} เท่าของมูลค่าโบนัส เป้าหมาย: {{target}}",
        "wl_line4": "คุณสามารถยกเลิกโบนัสเมื่อไม่มีรายการเทรดที่เกี่ยวข้องเปิดอยู่ การยกเลิกจะลบยอดโปรโมชันที่เหลือทั้งหมด เงินของคุณเองรวมถึงเงินฝากจะยังคงอยู่",
        "wl_line5": "เมื่อกดฝากเงิน คุณยอมรับเงื่อนไขเหล่านี้ ระบบจะตรวจสอบความถูกต้องของคูปองเมื่อสร้างคำขอ"
      },
      "bonus_terms": {
        "title": "เงื่อนไขโบนัส",
        "general_title": "ข้อมูลทั่วไป",
        "general_text": "โบนัสเป็นสิทธิประโยชน์ที่แพลตฟอร์มมอบให้ผู้เทรด ผู้เทรดมีหน้าที่ตรวจสอบเงื่อนไขขณะใช้งาน ใช้คูปองได้ครั้งละหนึ่งใบเท่านั้น",
        "volume_title": "ปริมาณการเทรด",
        "volume_text": "เงินที่ฝากโดยใช้โบนัสจะถอนได้โดยไม่มีข้อจำกัดเมื่อทำยอดเทรดขั้นต่ำตามเงื่อนไขโบนัสครบแล้ว",
        "limits_title": "วงเงินและการยกเลิก",
        "limits_text": "คูปองอาจมีข้อจำกัดการเปิดใช้และการใช้งาน หากยอดบัญชีจริงต่ำกว่าจำนวนที่ใช้ร่วมกับโบนัส คูปองจะถูกยกเลิกโดยอัตโนมัติ",
        "wl_volume_text": "เงินฝากด้วยคูปองและยอดโปรโมชันอยู่ภายใต้เป้าหมายปริมาณเทรด รายการชนะนับเงินลงทุนและกำไร รายการแพ้นับเงินลงทุน การคืนเงินไม่นับรวม",
        "wl_limits_text": "คูปองอาจมีข้อจำกัดตามผู้ใช้ สกุลเงินและช่วงเวลา คุณยกเลิกโบนัสได้เมื่อไม่มีรายการเทรดที่เกี่ยวข้องเปิดอยู่ ระบบจะลบยอดโปรโมชันที่เหลือทั้งหมดและเก็บเงินของคุณรวมถึงเงินฝากไว้"
      },
      "common": {
        "cancel": "ยกเลิก"
      }
    }
  },
  "vi-VN": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Đã hủy"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Không thể hủy lệnh rút tiền.",
        "cancel_withdraw": "Hủy rút tiền",
        "cancel_withdraw_confirm_title": "Hủy rút tiền",
        "cancel_withdraw_confirm_text": "Bạn có thực sự muốn hủy yêu cầu rút tiền đang chờ này không? Số tiền sẽ được hoàn về tài khoản.",
        "confirm_cancel_withdraw": "Xác nhận hủy"
      },
      "withdraw": {
        "insufficient_balance": "Số dư không đủ."
      },
      "bonus_tc": {
        "title": "Điều khoản và điều kiện:",
        "line1_prefix": "Tiền nạp tối thiểu để kích hoạt mã là",
        "line1_mid": "và mức tối đa cho phép là",
        "line2_prefix": "Khoản thưởng cộng thêm",
        "line2_suffix": "tiền nạp vào số dư tài khoản thực. Chỉ được rút tiền nạp và thưởng sau khi đạt khối lượng giao dịch yêu cầu bằng",
        "line2_end": "giá trị tiền thưởng.",
        "line3_prefix": "Bạn có thể rút tiền thưởng sau khi khối lượng giao dịch ròng đạt",
        "line4": "Nhà môi giới có quyền thay đổi điều khoản thưởng hoặc kết thúc khuyến mãi bất cứ lúc nào mà không cần thông báo trước.",
        "line5": "Vốn nạp không sử dụng tiền thưởng có thể rút bất cứ lúc nào.",
        "wl_line2": "Khoản thưởng cộng {{pct}}% ({{amount}}) vào số dư khuyến mãi của tài khoản thực.",
        "wl_line3": "Tiền nạp dùng mã này và số dư khuyến mãi chịu điều kiện rollover bằng {{multiple}} lần giá trị thưởng. Mục tiêu: {{target}}.",
        "wl_line4": "Bạn có thể hủy thưởng khi không có giao dịch liên quan đang mở. Việc hủy xóa toàn bộ số dư khuyến mãi còn lại. Tiền của bạn, bao gồm tiền nạp, được giữ nguyên.",
        "wl_line5": "Khi nhấn Nạp tiền, bạn chấp nhận các điều kiện này. Hiệu lực mã được kiểm tra khi tạo yêu cầu."
      },
      "bonus_terms": {
        "title": "Điều kiện tiền thưởng",
        "general_title": "Thông tin chung",
        "general_text": "Tiền thưởng là quyền lợi nền tảng cung cấp cho nhà giao dịch. Nhà giao dịch có trách nhiệm kiểm tra điều kiện khi sử dụng. Chỉ được sử dụng một mã mỗi lần.",
        "volume_title": "Khối lượng giao dịch",
        "volume_text": "Tiền nạp sử dụng thưởng được rút không hạn chế sau khi đạt khối lượng giao dịch tối thiểu yêu cầu theo khoản thưởng.",
        "limits_title": "Giới hạn và hủy",
        "limits_text": "Mã có thể bị giới hạn kích hoạt và sử dụng. Nếu số dư thực thấp hơn số tiền đã sử dụng cùng thưởng, mã sẽ tự động bị hủy.",
        "wl_volume_text": "Tiền nạp dùng mã và số dư khuyến mãi chịu mục tiêu khối lượng giao dịch. Giao dịch thắng tính vốn và lợi nhuận; giao dịch thua tính vốn. Tiền hoàn lại không được tính.",
        "wl_limits_text": "Mã có thể có giới hạn theo người dùng, tiền tệ và thời gian. Bạn có thể hủy thưởng khi không có giao dịch liên quan đang mở. Việc hủy xóa toàn bộ số dư khuyến mãi còn lại và giữ nguyên tiền của bạn, gồm tiền nạp."
      },
      "common": {
        "cancel": "Hủy"
      }
    }
  },
  "zh-HK": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "已取消"
        }
      },
      "history": {
        "cancel_withdraw_failed": "無法取消提款。",
        "cancel_withdraw": "取消提款",
        "cancel_withdraw_confirm_title": "取消提款",
        "cancel_withdraw_confirm_text": "確定要取消此待處理提款嗎？款項將退回你的帳戶。",
        "confirm_cancel_withdraw": "確認取消"
      },
      "withdraw": {
        "insufficient_balance": "餘額不足。"
      },
      "bonus_tc": {
        "title": "條款及細則：",
        "line1_prefix": "啟用優惠券的最低存款為",
        "line1_mid": "而最高限額為",
        "line2_prefix": "獎金會增加",
        "line2_suffix": "的存款至你的真實帳戶餘額。達到所需交易量後才可提取存款及獎金，該交易量為",
        "line2_end": "獎金金額。",
        "line3_prefix": "當淨交易量達到以下金額後，你可提取獎金：",
        "line4": "經紀商保留隨時更改獎金條款或終止此優惠而不作事先通知的權利。",
        "line5": "未使用獎金的存款可隨時提取。",
        "wl_line2": "獎金會將 {{pct}}%（{{amount}}）加入真實帳戶的優惠餘額。",
        "wl_line3": "使用此優惠券的存款及優惠餘額須達到獎金金額的 {{multiple}} 倍交易量。目標：{{target}}。",
        "wl_line4": "沒有相關未平倉交易時可取消獎金。取消會移除全部剩餘優惠餘額。自有資金（包括存款）會保留。",
        "wl_line5": "按下存款即表示你接受這些條件。建立申請時會核實優惠券有效性。"
      },
      "bonus_terms": {
        "title": "獎金條件",
        "general_title": "一般資訊",
        "general_text": "獎金是平台提供予交易者的優惠。交易者須在使用時自行查閱獎金條件。每次只可使用一張優惠券。",
        "volume_title": "交易量",
        "volume_text": "使用獎金的存款在達到該獎金所需的最低交易量後，可不受限制地提取。",
        "limits_title": "限額及取消",
        "limits_text": "優惠券或設啟用及使用限制。如真實帳戶餘額低於使用獎金的金額，優惠券將自動取消。",
        "wl_volume_text": "使用優惠券的存款及優惠餘額受交易量目標限制。獲利交易計入投資額及利潤，虧損交易計入投資額。退款不計入目標。",
        "wl_limits_text": "優惠券或按用戶、貨幣及期間設限。沒有相關未平倉交易時可取消獎金。取消會移除全部剩餘優惠餘額，並保留自有資金（包括存款）。"
      },
      "common": {
        "cancel": "取消"
      }
    }
  },
  "en-GB": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Cancelled"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Unable to cancel withdrawal.",
        "cancel_withdraw": "Cancel withdrawal",
        "cancel_withdraw_confirm_title": "Cancel withdrawal",
        "cancel_withdraw_confirm_text": "Do you really want to cancel this pending withdrawal? The amount will be returned to your account.",
        "confirm_cancel_withdraw": "Confirm cancellation"
      },
      "withdraw": {
        "insufficient_balance": "Insufficient balance."
      },
      "bonus_tc": {
        "title": "Terms and conditions:",
        "line1_prefix": "The minimum deposit to activate the coupon is",
        "line1_mid": "and the maximum allowed is",
        "line2_prefix": "The bonus adds",
        "line2_suffix": "of the deposit to your real account balance. Withdrawal of the deposited amount plus bonus is only permitted after reaching a required trading volume of",
        "line2_end": "the bonus amount.",
        "line3_prefix": "You may withdraw the bonus once your net trading volume reaches",
        "line4": "The broker reserves the right to change the bonus terms or end this promotion at any time without prior notice.",
        "line5": "Capital deposited without a bonus may be withdrawn at any time.",
        "wl_line2": "The bonus adds {{pct}}% ({{amount}}) to your real account’s promotional balance.",
        "wl_line3": "The amount deposited with this coupon and the promotional balance are subject to a rollover of {{multiple}}x the bonus amount. Target: {{target}}.",
        "wl_line4": "You may cancel the bonus when there are no open linked trades. Cancellation removes the entire remaining promotional balance. Your own funds, including the deposit, are preserved.",
        "wl_line5": "By clicking Deposit, you accept these conditions. Coupon validity is checked when the request is created."
      },
      "bonus_terms": {
        "title": "Bonus conditions",
        "general_title": "General information",
        "general_text": "Bonuses are benefits offered by the platform to traders. Traders are responsible for checking the bonus conditions when using them. Only one coupon may be used at a time.",
        "volume_title": "Trading volume",
        "volume_text": "Withdrawals of funds deposited using a bonus become unrestricted once the trader reaches the minimum required trading volume for that bonus.",
        "limits_title": "Limits and cancellation",
        "limits_text": "Coupons may have activation and usage limits. If the real account balance falls below the amount used with the bonus, the coupon will be cancelled automatically.",
        "wl_volume_text": "The amount deposited with a coupon and the promotional balance are subject to the trading-volume target. Winning trades count the stake and profit; losing trades count the stake. Refunds do not count towards the target.",
        "wl_limits_text": "Coupons may have limits per user, currency and period. You may cancel the bonus when there are no open linked trades. Cancellation removes the entire remaining promotional balance and preserves your own funds, including the deposit."
      },
      "common": {
        "cancel": "Cancel"
      }
    }
  },
  "en-SG": {
    "wallet": {
      "status": {
        "withdraw": {
          "canceled": "Cancelled"
        }
      },
      "history": {
        "cancel_withdraw_failed": "Unable to cancel withdrawal.",
        "cancel_withdraw": "Cancel withdrawal",
        "cancel_withdraw_confirm_title": "Cancel withdrawal",
        "cancel_withdraw_confirm_text": "Do you really want to cancel this pending withdrawal? The amount will be returned to your account.",
        "confirm_cancel_withdraw": "Confirm cancellation"
      },
      "withdraw": {
        "insufficient_balance": "Insufficient balance."
      },
      "bonus_tc": {
        "title": "Terms and conditions:",
        "line1_prefix": "The minimum deposit to activate the coupon is",
        "line1_mid": "and the maximum allowed is",
        "line2_prefix": "The bonus adds",
        "line2_suffix": "of the deposit to your real account balance. Withdrawal of the deposited amount plus bonus is only permitted after reaching a required trading volume of",
        "line2_end": "the bonus amount.",
        "line3_prefix": "You may withdraw the bonus once your net trading volume reaches",
        "line4": "The broker reserves the right to change the bonus terms or end this promotion at any time without prior notice.",
        "line5": "Capital deposited without a bonus may be withdrawn at any time.",
        "wl_line2": "The bonus adds {{pct}}% ({{amount}}) to your real account’s promotional balance.",
        "wl_line3": "The amount deposited with this coupon and the promotional balance are subject to a rollover of {{multiple}}x the bonus amount. Target: {{target}}.",
        "wl_line4": "You may cancel the bonus when there are no open linked trades. Cancellation removes the entire remaining promotional balance. Your own funds, including the deposit, are preserved.",
        "wl_line5": "By clicking Deposit, you accept these conditions. Coupon validity is checked when the request is created."
      },
      "bonus_terms": {
        "title": "Bonus conditions",
        "general_title": "General information",
        "general_text": "Bonuses are benefits offered by the platform to traders. Traders are responsible for checking the bonus conditions when using them. Only one coupon may be used at a time.",
        "volume_title": "Trading volume",
        "volume_text": "Withdrawals of funds deposited using a bonus become unrestricted once the trader reaches the minimum required trading volume for that bonus.",
        "limits_title": "Limits and cancellation",
        "limits_text": "Coupons may have activation and usage limits. If the real account balance falls below the amount used with the bonus, the coupon will be cancelled automatically.",
        "wl_volume_text": "The amount deposited with a coupon and the promotional balance are subject to the trading-volume target. Winning trades count the stake and profit; losing trades count the stake. Refunds do not count towards the target.",
        "wl_limits_text": "Coupons may have limits per user, currency and period. You may cancel the bonus when there are no open linked trades. Cancellation removes the entire remaining promotional balance and preserves your own funds, including the deposit."
      },
      "common": {
        "cancel": "Cancel"
      }
    }
  }
});
