export class DateUtils {
  private static extractDateOnly(dateString: string): string {
    return dateString.split(' ')[0];
  }

  private static parseToLocalDate(dateString: string): Date {
    const dateOnly = this.extractDateOnly(dateString);
    const [year, month, day] = dateOnly.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  static getDayName(dateString: string): string {
    const date = this.parseToLocalDate(dateString);
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return days[date.getDay()];
  }

  static formatDate(dateString: string): string {
    const date = this.parseToLocalDate(dateString);
    return date.toLocaleDateString('es-ES', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    });
  }

  static sumDaysToDate(dateString: string, days: number): string {
    const date = this.parseToLocalDate(dateString);
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  }
}

