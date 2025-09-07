import React, { lazy, Suspense } from 'react';
import Widget from './Widget';
import useDashboardStore from '../../store/dashboardStore';
import Card from '../ui/Card';

const widgetComponents = {
  CloudAccounts: lazy(() => import('./CSPMWidgets/CloudAccounts')),
  CloudRiskAssessment: lazy(() => import('./CSPMWidgets/CloudRiskAssessment')),
  NamespaceAlerts: lazy(() => import('./CWPPWidgets/NamespaceAlerts')),
  WorkloadAlerts: lazy(() => import('./CWPPWidgets/WorkloadAlerts')),
  ImageRiskAssessment: lazy(() => import('./RegistryScanWidgets/ImageRiskAssessment')),
  ImageSecurityIssues: lazy(() => import('./RegistryScanWidgets/ImageSecurityIssues')),
  DynamicWidget: lazy(() => import('./DynamicWidgets/DynamicGraphWidget')),
};

const WidgetGrid = ({ category }) => {
  const { removeWidget } = useDashboardStore();

  const handleRemove = (widgetId) => {
    removeWidget(category.id, widgetId);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {category.widgets.map((widget) => {
        const Component = widgetComponents[widget.component];
        return (
          <Widget key={widget.id} title={widget.title} onRemove={() => handleRemove(widget.id)}>
            <Suspense fallback={<div>Loading...</div>}>
              {Component ? <Component data={widget.data} category={category.id} /> : <div className="text-center text-gray-500">Component not found</div>}
            </Suspense>
          </Widget>
        );
      })}
      <Card className="flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300">
        + Add widget
      </Card>
    </div>
  );
};
export default WidgetGrid;