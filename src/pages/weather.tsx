import { ErrorBoundary } from '@/features/weather/ErrorBoundary';
import { WeatherContent } from '@/features/weather/WeatherContent';

export default function Weather() {
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <ErrorBoundary>
        <WeatherContent />
      </ErrorBoundary>
    </main>
  );
}
