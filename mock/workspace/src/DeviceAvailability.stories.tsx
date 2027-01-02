import { InferenceDeviceCard } from '../../../web/admin/src/components/InferenceDeviceCard';
import { ServiceControls } from '../../../web/admin/src/components/ServiceControlPanel';
import hardware from '../../../web/admin/src/pages/HardwareMonitor.module.css';
import '../../../web/admin/src/index.module.css';
import { ComfyUILaunchError } from '../../../web/app/src/ComfyUIPage';
import { ComfyUIRequestError } from '../../../web/app/src/api';
import { LangProvider } from '../../../web/app/src/i18n/i18n';
import app from '../../../web/app/src/index.module.css';
import shared from '../../../web/shared/src/styles.module.css';
import { deviceTarget } from './adminEngineDeviceFixture';
import { captureInRunner } from './acceptance';

export default { title: 'Devices/Availability' };

export const Hardware = {
  tags: ['test'],
  render: () => <main className={hardware.root}>
    <div data-hardware-states style={{ width: 1200, padding: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
      {(['fresh', 'stale', 'unavailable'] as const).map(availability =>
        <InferenceDeviceCard key={availability} target={{ ...deviceTarget(), availability, label: availability, inferenceSlots: [] }}
          headStatus={<ServiceControls panel={{ rows: [], pools: [] }} stale={availability !== 'fresh'} onToggle={async () => {}} />} />)}
    </div>
  </main>,
  play: () => captureInRunner('[data-hardware-states]', 'hardware-status'),
};

export const ComfyLaunch = {
  tags: ['test'],
  render: () => <div className={`${shared.root} ${app.root}`}><LangProvider>
    <div data-launch-errors style={{ width: 500, padding: 16, display: 'grid', gap: 10 }}>
      {['comfyui_service_stopped', 'comfyui_engine_unavailable', 'comfyui_upstream_timeout', 'gateway'].map(code =>
        <ComfyUILaunchError key={code} error={new ComfyUIRequestError(code, '')} />)}
    </div>
  </LangProvider></div>,
  play: () => captureInRunner('[data-launch-errors]', 'comfyui-launch'),
};
