import { OperatingStatus, PastelariaConfig } from '../types/delivery';

export interface OperatingStatusReport {
  status: OperatingStatus;
  badgeLabel: string;
  detailLabel: string;
  acceptsImmediateOrders: boolean;
}

const DAY_LABELS = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
];

function parseMinutes(hhmm: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(hhmm.trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

function getSaoPauloNow(): { dayOfWeek: number; minutesOfDay: number } {
  const now = new Date();
  try {
    const weekdayStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'short',
    }).format(now);
    const timeParts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekdayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };

    const hour = Number(
      timeParts.find((p) => p.type === 'hour')?.value ?? now.getHours()
    );
    const minute = Number(
      timeParts.find((p) => p.type === 'minute')?.value ?? now.getMinutes()
    );

    return {
      dayOfWeek: weekdayMap[weekdayStr] ?? now.getDay(),
      minutesOfDay: hour * 60 + minute,
    };
  } catch {
    return {
      dayOfWeek: now.getDay(),
      minutesOfDay: now.getHours() * 60 + now.getMinutes(),
    };
  }
}

export function evaluateOperatingStatus(
  config: PastelariaConfig
): OperatingStatusReport {
  if (config.temporarilyUnavailable) {
    return {
      status: 'temporarily_unavailable',
      badgeLabel: 'Temporariamente indisponível',
      detailLabel: 'Atendimento pausado temporariamente pelo estabelecimento.',
      acceptsImmediateOrders: false,
    };
  }

  const configuredDays = Object.values(config.hoursByDay).filter(Boolean);
  if (configuredDays.length === 0) {
    return {
      status: 'unconfigured',
      badgeLabel: 'Horário não informado',
      detailLabel:
        'Horários de funcionamento serão exibidos após configuração oficial.',
      acceptsImmediateOrders: config.demoMode,
    };
  }

  const { dayOfWeek, minutesOfDay } = getSaoPauloNow();
  const todaySchedule = config.hoursByDay[dayOfWeek];

  if (!todaySchedule) {
    return {
      status: 'closed',
      badgeLabel: 'Fechado hoje',
      detailLabel: `${DAY_LABELS[dayOfWeek]} · Sem atendimento programado.`,
      acceptsImmediateOrders: false,
    };
  }

  const openMinutes = parseMinutes(todaySchedule.open);
  const closeMinutes = parseMinutes(todaySchedule.close);

  if (openMinutes === null || closeMinutes === null) {
    return {
      status: 'unconfigured',
      badgeLabel: 'Horário não informado',
      detailLabel: 'Consulte o horário atualizado pelo WhatsApp.',
      acceptsImmediateOrders: config.demoMode,
    };
  }

  const isOpenNow =
    closeMinutes >= openMinutes
      ? minutesOfDay >= openMinutes && minutesOfDay < closeMinutes
      : minutesOfDay >= openMinutes || minutesOfDay < closeMinutes;

  if (isOpenNow) {
    return {
      status: 'open',
      badgeLabel: `Aberto agora · até ${todaySchedule.close}`,
      detailLabel: `${DAY_LABELS[dayOfWeek]}: ${todaySchedule.open} às ${todaySchedule.close} (horário de Brasília)`,
      acceptsImmediateOrders: true,
    };
  }

  return {
    status: 'closed',
    badgeLabel: 'Fechado no momento',
    detailLabel: `${DAY_LABELS[dayOfWeek]}: atendimento das ${todaySchedule.open} às ${todaySchedule.close}.`,
    acceptsImmediateOrders: false,
  };
}

export function formatWeeklyScheduleRows(
  config: PastelariaConfig
): Array<{ dayLabel: string; hoursLabel: string }> {
  return DAY_LABELS.map((dayLabel, idx) => {
    const slot = config.hoursByDay[idx];
    return {
      dayLabel,
      hoursLabel: slot ? `${slot.open} – ${slot.close}` : 'Não informado',
    };
  });
}
