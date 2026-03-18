
import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckSquare,
  ClipboardList,
  Clock3,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  NotebookPen,
  Pencil,
  Plus,
  ShieldAlert,
  Trash2,
  UserCog,
  Users,
  Wrench,
  Database,
  Server,
  Network,
  Search,
  Filter,
  Grip,
  List,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const analystsSeed = [
  { id: 1, name: 'Ana Paula', area: 'Projetos', role: 'Analista' },
  { id: 2, name: 'Bruno Oliveira', area: 'Sistemas', role: 'Analista' },
  { id: 3, name: 'Carla Mendes', area: 'Infraestrutura', role: 'Analista' },
  { id: 4, name: 'Diego Santos', area: 'BI', role: 'Gestor' },
  { id: 5, name: 'Fernanda Lima', area: 'Projetos', role: 'Gestora' },
];

const initialProjects = [
  {
    id: 1,
    name: 'Portal de Credenciamento',
    client: 'Diretoria Médica',
    priority: 'Alta',
    responsibles: ['Ana Paula', 'Bruno Oliveira'],
    phase: 'Em andamento',
    progress: 58,
    startDate: '2026-03-03',
    endDate: '2026-04-22',
    observation: 'Portal de credenciamento médico e de terceiros.',
    po: 'Ana Paula',
    risks: [
      { id: 91, taskId: 202, taskTitle: 'Validar telas com stakeholders', projectName: 'Portal de Credenciamento', probability: 4, severity: 9, level: 'Alta', score: 36 },
    ],
    activities: [
      { id: 201, title: 'Mapear jornada do portal', done: true, assignee: 'Fernanda Lima', dueDate: '2026-03-08', needsDeadline: false },
      { id: 202, title: 'Validar telas com stakeholders', done: false, assignee: 'Bruno Oliveira', dueDate: '2026-03-18', needsDeadline: false },
      { id: 203, title: 'Integrar cadastro com ERP', done: false, assignee: 'Ana Paula', dueDate: '2026-03-26', needsDeadline: false },
    ],
  },
  {
    id: 2,
    name: 'Modernização da Infraestrutura',
    client: 'TI Corporativa',
    priority: 'Média',
    responsibles: ['Carla Mendes', 'Diego Santos'],
    phase: 'Planejamento',
    progress: 28,
    startDate: '2026-03-10',
    endDate: '2026-05-02',
    observation: 'Atualização de servidores e melhoria de monitoramento.',
    po: 'Carla Mendes',
    risks: [],
    activities: [
      { id: 301, title: 'Inventário dos ativos', done: true, assignee: 'Carla Mendes', dueDate: '2026-03-12', needsDeadline: false },
      { id: 302, title: 'Definir arquitetura alvo', done: false, assignee: 'Diego Santos', dueDate: '', needsDeadline: true },
      { id: 303, title: 'Plano de migração', done: false, assignee: 'Carla Mendes', dueDate: '2026-03-29', needsDeadline: false },
    ],
  },
  {
    id: 3,
    name: 'Painel Executivo BI',
    client: 'Controladoria',
    priority: 'Baixa',
    responsibles: ['Diego Santos'],
    phase: 'Em revisão',
    progress: 78,
    startDate: '2026-02-20',
    endDate: '2026-03-30',
    observation: 'Painel gerencial com KPIs financeiros e assistenciais.',
    po: 'Diego Santos',
    risks: [],
    activities: [
      { id: 401, title: 'Definir métricas do painel', done: true, assignee: 'Diego Santos', dueDate: '2026-02-25', needsDeadline: false },
      { id: 402, title: 'Construir dashboards', done: true, assignee: 'Diego Santos', dueDate: '2026-03-12', needsDeadline: false },
      { id: 403, title: 'Homologação com diretoria', done: false, assignee: 'Fernanda Lima', dueDate: '2026-03-24', needsDeadline: false },
    ],
  },
];

const manualTasksSeed = [
  { id: 1, title: 'Atualizar cronograma executivo', done: false, priority: 'Alta', due: 'Hoje, 10:00', source: 'manual' },
  { id: 2, title: 'Validar orçamento com diretoria', done: false, priority: 'Média', due: 'Hoje, 14:00', source: 'manual' },
  { id: 3, title: 'Enviar pauta da reunião semanal', done: true, priority: 'Baixa', due: 'Concluída às 08:15', source: 'manual' },
];

const meetingsSeed = [
  { id: 1, title: 'Reunião de alinhamento operacional', time: '11:00', room: 'Sala 02' },
  { id: 2, title: 'Status com coordenação de projetos', time: '15:00', room: 'Google Meet' },
];

const notesSeed = [
  { id: 1, title: 'Emails importantes', content: 'Confirmar retorno do fornecedor e validar impacto no cronograma geral.', date: '06/02/2026 17:03' },
  { id: 2, title: 'Pendências da semana', content: 'Atualizar responsáveis das entregas críticas e revisar marcos da timeline.', date: '07/02/2026 09:20' },
];

const emptyProjectForm = {
  name: '',
  client: '',
  priority: 'Média',
  responsibles: [],
  phase: 'Planejamento',
  progress: 0,
  startDate: '',
  endDate: '',
  observation: '',
  po: 'Ana Paula',
  risks: [],
  activities: [],
};

function getRiskMeta(probability, severity) {
  const score = Number(probability) * Number(severity);
  if (score >= 31) return {
    label: 'Alta', score,
    badge: 'bg-rose-100 text-rose-700 border-rose-200',
    border: 'border-rose-300',
    glow: 'shadow-[0_0_0_1px_rgba(244,63,94,0.12),0_18px_40px_rgba(244,63,94,0.12)]'
  };
  if (score >= 11) return {
    label: 'Média', score,
    badge: 'bg-amber-100 text-amber-700 border-amber-200',
    border: 'border-amber-300',
    glow: 'shadow-[0_0_0_1px_rgba(245,158,11,0.10),0_18px_40px_rgba(245,158,11,0.10)]'
  };
  return {
    label: 'Baixa', score,
    badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    border: 'border-emerald-300',
    glow: 'shadow-[0_0_0_1px_rgba(16,185,129,0.10),0_18px_40px_rgba(16,185,129,0.10)]'
  };
}

function menuTone(name) {
  switch (name) {
    case 'Dashboard': return 'bg-sky-50 text-sky-600';
    case 'Meu Dia': return 'bg-violet-50 text-violet-600';
    case 'Projetos': return 'bg-emerald-50 text-emerald-600';
    case 'Tarefas': return 'bg-amber-50 text-amber-600';
    case 'Timeline': return 'bg-indigo-50 text-indigo-600';
    case 'Gestão de Riscos': return 'bg-rose-50 text-rose-600';
    case 'Reuniões': return 'bg-cyan-50 text-cyan-600';
    case 'Relatórios de Tempo': return 'bg-slate-100 text-slate-700';
    case 'Recursos': return 'bg-fuchsia-50 text-fuchsia-600';
    default: return 'bg-slate-100 text-slate-700';
  }
}

function areaIcon(area) {
  switch (area) {
    case 'Projetos': return FolderKanban;
    case 'Sistemas': return Wrench;
    case 'Infraestrutura': return Server;
    case 'BI': return Database;
    default: return Network;
  }
}

function classNames(...xs) {
  return xs.filter(Boolean).join(' ');
}

export default function App() {
  const [activeMenu, setActiveMenu] = useState('Meu Dia');
  const [projectScreen, setProjectScreen] = useState('list');
  const [editingProjectId, setEditingProjectId] = useState(null);

  const [analysts, setAnalysts] = useState(analystsSeed);
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(manualTasksSeed);
  const [meetings, setMeetings] = useState(meetingsSeed);
  const [notes, setNotes] = useState(notesSeed);

  const [selectedAnalyst, setSelectedAnalyst] = useState('Ana Paula');
  const [selectedTimelineProjectId, setSelectedTimelineProjectId] = useState(1);
  const [selectedRiskProjectId, setSelectedRiskProjectId] = useState(1);
  const [selectedRiskTaskId, setSelectedRiskTaskId] = useState('');
  const [riskProbability, setRiskProbability] = useState(3);
  const [riskSeverity, setRiskSeverity] = useState(3);
  const [timeReportMode, setTimeReportMode] = useState('Semanal');

  const [projectForm, setProjectForm] = useState(emptyProjectForm);
  const [resourceForm, setResourceForm] = useState({ name: '', area: 'Projetos', role: 'Analista' });

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showMeetingForm, setShowMeetingForm] = useState(false);
  const [showNoteForm, setShowNoteForm] = useState(false);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newMeetingTitle, setNewMeetingTitle] = useState('');
  const [newMeetingTime, setNewMeetingTime] = useState('09:00');
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newActivityTitle, setNewActivityTitle] = useState('');
  const [newActivityAssignee, setNewActivityAssignee] = useState('Ana Paula');

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Meu Dia', icon: CheckSquare },
    { name: 'Projetos', icon: FolderKanban },
    { name: 'Tarefas', icon: ClipboardList },
    { name: 'Timeline', icon: CalendarDays },
    { name: 'Gestão de Riscos', icon: ShieldAlert },
    { name: 'Reuniões', icon: Users },
    { name: 'Relatórios de Tempo', icon: BarChart3 },
    { name: 'Recursos', icon: UserCog },
  ];

  const calcProgress = (activities) => {
    if (!activities.length) return 0;
    return Math.round((activities.filter((a) => a.done).length / activities.length) * 100);
  };

  const selectedRiskProject = useMemo(
    () => projects.find((project) => project.id === selectedRiskProjectId) || projects[0] || null,
    [projects, selectedRiskProjectId]
  );

  const riskTasksForSelectedProject = selectedRiskProject?.activities || [];
  const calculatedRisk = useMemo(() => getRiskMeta(riskProbability, riskSeverity), [riskProbability, riskSeverity]);

  const projectLinkedTasks = useMemo(
    () =>
      projects.flatMap((project) =>
        project.activities.map((activity) => ({
          id: `project-${project.id}-${activity.id}`,
          title: activity.title,
          done: activity.done,
          priority: project.priority,
          due: activity.dueDate ? `Prazo: ${activity.dueDate}` : 'Prazo não definido',
          source: 'project',
          projectId: project.id,
          projectName: project.name,
          assignee: activity.assignee,
          needsDeadline: activity.needsDeadline,
          activityId: activity.id,
        }))
      ),
    [projects]
  );

  const combinedTasks = useMemo(
    () => [...projectLinkedTasks.filter((task) => task.assignee === selectedAnalyst), ...tasks],
    [projectLinkedTasks, selectedAnalyst, tasks]
  );
  const activeTasks = useMemo(() => combinedTasks.filter((task) => !task.done), [combinedTasks]);
  const completedTasks = useMemo(() => combinedTasks.filter((task) => task.done), [combinedTasks]);

  const dashboardCards = [
    { title: 'Projetos Ativos', value: String(projects.length), subtitle: 'Projetos em acompanhamento', tone: 'bg-white border-slate-200' },
    { title: 'Minhas Tarefas', value: String(combinedTasks.length), subtitle: 'Atividades atribuídas', tone: 'bg-violet-50 border-violet-100' },
    { title: 'Riscos Abertos', value: String(projects.reduce((acc, p) => acc + (p.risks?.length || 0), 0)), subtitle: 'Riscos monitorados', tone: 'bg-rose-50 border-rose-100' },
    { title: 'Recursos', value: String(analysts.length), subtitle: 'Analistas e gestores', tone: 'bg-cyan-50 border-cyan-100' },
  ];

  const projectReportSummary = useMemo(
    () =>
      projects.map((project) => {
        const estimated = project.activities.reduce((acc, activity) => {
          if (!activity.dueDate) return acc;
          return acc + (project.priority === 'Alta' ? 8 : project.priority === 'Média' ? 6 : 4);
        }, 0);
        const worked = project.activities.reduce((acc, activity) => {
          if (!activity.done || !activity.dueDate) return acc;
          return acc + (project.priority === 'Alta' ? 8 : project.priority === 'Média' ? 6 : 4);
        }, 0);
        return {
          id: project.id,
          name: project.name,
          worked,
          estimated,
          percent: estimated ? Math.round((worked / estimated) * 100) : 0,
        };
      }),
    [projects]
  );

  const reportTasks = useMemo(
    () =>
      projects.flatMap((project) =>
        project.activities.map((activity) => {
          const estimatedHours = activity.dueDate
            ? project.priority === 'Alta'
              ? 8
              : project.priority === 'Média'
              ? 6
              : 4
            : 0;
          const workedHours = activity.done ? estimatedHours : 0;
          return {
            id: `${project.id}-${activity.id}`,
            title: activity.title,
            projectName: project.name,
            responsible: activity.assignee,
            status: activity.done ? 'Concluído' : activity.needsDeadline ? 'Pendente Prazo' : 'Em andamento',
            workedHours,
            estimatedHours,
          };
        })
      ),
    [projects]
  );

  const productivityBars = useMemo(() => {
    const base =
      timeReportMode === 'Semanal'
        ? [
            { label: 'Seg', hours: 4 },
            { label: 'Ter', hours: 6 },
            { label: 'Qua', hours: 5 },
            { label: 'Qui', hours: 7 },
            { label: 'Sex', hours: 3 },
          ]
        : [
            { label: 'S1', hours: 22 },
            { label: 'S2', hours: 18 },
            { label: 'S3', hours: 26 },
            { label: 'S4', hours: 20 },
          ];
    const totalWorked = reportTasks.reduce((acc, task) => acc + task.workedHours, 0);
    if (!totalWorked) return base.map((item) => ({ ...item, hours: 0 }));
    return base.map((item, index) => ({
      ...item,
      hours: Math.max(1, Math.round(totalWorked / base.length) + (index % 2 === 0 ? 1 : -1)),
    }));
  }, [reportTasks, timeReportMode]);

  const maxProductivity = Math.max(...productivityBars.map((item) => item.hours), 1);

  const getProjectRiskClass = (project) => {
    const risks = project?.risks || [];
    if (risks.some((risk) => risk.level === 'Alta')) return getRiskMeta(5, 15);
    if (risks.some((risk) => risk.level === 'Média')) return getRiskMeta(3, 5);
    if (risks.some((risk) => risk.level === 'Baixa')) return getRiskMeta(1, 5);
    return null;
  };

  const toggleTask = (task) => {
    if (task.source === 'project') {
      setProjects((current) =>
        current.map((project) => {
          if (project.id !== task.projectId) return project;
          const updatedActivities = project.activities.map((activity) =>
            activity.id === task.activityId
              ? { ...activity, done: !activity.done, needsDeadline: activity.dueDate ? false : activity.needsDeadline }
              : activity
          );
          return { ...project, activities: updatedActivities, progress: calcProgress(updatedActivities) };
        })
      );
      return;
    }
    setTasks((current) =>
      current.map((item) =>
        item.id === task.id ? { ...item, done: !item.done, due: !item.done ? 'Concluída agora' : 'Reaberta' } : item
      )
    );
  };

  const addTask = () => {
    if (!newTaskTitle.trim()) return;
    setTasks((current) => [
      { id: Date.now(), title: newTaskTitle, done: false, priority: 'Média', due: 'Hoje', source: 'manual' },
      ...current,
    ]);
    setNewTaskTitle('');
    setShowTaskForm(false);
  };

  const addMeeting = () => {
    if (!newMeetingTitle.trim()) return;
    setMeetings((current) => [
      { id: Date.now(), title: newMeetingTitle, time: newMeetingTime, room: 'A definir' },
      ...current,
    ]);
    setNewMeetingTitle('');
    setNewMeetingTime('09:00');
    setShowMeetingForm(false);
  };

  const addNote = () => {
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;
    setNotes((current) => [{ id: Date.now(), title: newNoteTitle, content: newNoteContent, date: 'Agora' }, ...current]);
    setNewNoteTitle('');
    setNewNoteContent('');
    setShowNoteForm(false);
  };

  const removeNote = (id) => setNotes((current) => current.filter((note) => note.id !== id));

  const openNewProjectScreen = () => {
    setEditingProjectId(null);
    setProjectForm({ ...emptyProjectForm, po: analysts[0]?.name || 'Ana Paula' });
    setNewActivityTitle('');
    setNewActivityAssignee(analysts[0]?.name || 'Ana Paula');
    setProjectScreen('form');
  };

  const openEditProjectScreen = (project) => {
    setEditingProjectId(project.id);
    setProjectForm({
      name: project.name,
      client: project.client,
      priority: project.priority,
      responsibles: project.responsibles,
      phase: project.phase,
      progress: project.progress,
      startDate: project.startDate,
      endDate: project.endDate,
      observation: project.observation,
      po: project.po,
      risks: project.risks || [],
      activities: project.activities || [],
    });
    setNewActivityTitle('');
    setNewActivityAssignee(project.po || analysts[0]?.name || 'Ana Paula');
    setProjectScreen('form');
  };

  const saveProject = () => {
    if (!projectForm.name.trim()) return;
    const normalizedActivities = projectForm.activities.map((activity) => ({ ...activity, needsDeadline: !activity.dueDate }));
    const payload = {
      ...projectForm,
      summary: projectForm.observation || 'Sem resumo',
      risks: projectForm.risks || [],
      activities: normalizedActivities,
      progress: normalizedActivities.length ? calcProgress(normalizedActivities) : Number(projectForm.progress) || 0,
    };

    if (editingProjectId) {
      setProjects((current) => current.map((project) => (project.id === editingProjectId ? { ...project, ...payload } : project)));
    } else {
      const newId = Date.now();
      setProjects((current) => [{ id: newId, ...payload }, ...current]);
      setSelectedTimelineProjectId(newId);
      setSelectedRiskProjectId(newId);
    }

    setProjectScreen('list');
    setEditingProjectId(null);
  };

  const deleteProject = (id) => setProjects((current) => current.filter((project) => project.id !== id));

  const toggleResponsible = (name) => {
    setProjectForm((current) => ({
      ...current,
      responsibles: current.responsibles.includes(name)
        ? current.responsibles.filter((item) => item !== name)
        : [...current.responsibles, name],
    }));
  };

  const addProjectActivity = () => {
    if (!newActivityTitle.trim()) return;
    setProjectForm((current) => ({
      ...current,
      activities: [
        ...current.activities,
        { id: Date.now(), title: newActivityTitle, done: false, assignee: newActivityAssignee, dueDate: '', needsDeadline: true },
      ],
    }));
    setNewActivityTitle('');
  };

  const toggleProjectFormActivity = (activityId) => {
    setProjectForm((current) => {
      const updatedActivities = current.activities.map((activity) =>
        activity.id === activityId ? { ...activity, done: !activity.done } : activity
      );
      return { ...current, activities: updatedActivities, progress: calcProgress(updatedActivities) };
    });
  };

  const updateProjectActivityDeadline = (activityId, dueDate) => {
    setProjectForm((current) => ({
      ...current,
      activities: current.activities.map((activity) =>
        activity.id === activityId ? { ...activity, dueDate, needsDeadline: !dueDate } : activity
      ),
    }));
  };

  const removeProjectActivity = (activityId) => {
    setProjectForm((current) => {
      const updatedActivities = current.activities.filter((activity) => activity.id !== activityId);
      return { ...current, activities: updatedActivities, progress: calcProgress(updatedActivities) };
    });
  };

  const updateLinkedTaskDeadline = (projectId, activityId, dueDate) => {
    setProjects((current) =>
      current.map((project) => {
        if (project.id !== projectId) return project;
        const updatedActivities = project.activities.map((activity) =>
          activity.id === activityId ? { ...activity, dueDate, needsDeadline: !dueDate } : activity
        );
        return { ...project, activities: updatedActivities };
      })
    );
  };

  const registerRisk = () => {
    if (!selectedRiskProject || !selectedRiskTaskId) return;
    const selectedActivity = selectedRiskProject.activities.find((activity) => String(activity.id) === String(selectedRiskTaskId));
    if (!selectedActivity) return;
    const meta = getRiskMeta(riskProbability, riskSeverity);

    setProjects((current) =>
      current.map((project) => {
        if (project.id !== selectedRiskProject.id) return project;
        return {
          ...project,
          risks: [
            {
              id: Date.now(),
              taskId: selectedActivity.id,
              taskTitle: selectedActivity.title,
              projectName: project.name,
              probability: Number(riskProbability),
              severity: Number(riskSeverity),
              level: meta.label,
              score: meta.score,
            },
            ...(project.risks || []),
          ],
        };
      })
    );
  };

  const removeRisk = (projectId, riskId) => {
    setProjects((current) =>
      current.map((project) =>
        project.id === projectId ? { ...project, risks: (project.risks || []).filter((risk) => risk.id !== riskId) } : project
      )
    );
  };

  const addResource = () => {
    if (!resourceForm.name.trim()) return;
    setAnalysts((current) => [...current, { id: Date.now(), name: resourceForm.name, area: resourceForm.area, role: resourceForm.role }]);
    setResourceForm({ name: '', area: 'Projetos', role: 'Analista' });
  };

  const deleteResource = (id) => setAnalysts((current) => current.filter((item) => item.id !== id));

  const quickActions = [
    { label: 'Nova Tarefa', icon: Plus, tone: 'bg-violet-50 text-violet-700 border-violet-100', action: () => setShowTaskForm((v) => !v) },
    { label: 'Nova Reunião', icon: Users, tone: 'bg-blue-50 text-blue-700 border-blue-100', action: () => setShowMeetingForm((v) => !v) },
    { label: 'Tomar Notas', icon: NotebookPen, tone: 'bg-amber-50 text-amber-700 border-amber-100', action: () => setShowNoteForm((v) => !v) },
    { label: 'Revisar Projetos', icon: FolderKanban, tone: 'bg-emerald-50 text-emerald-700 border-emerald-100', action: () => { setActiveMenu('Projetos'); setProjectScreen('list'); } },
  ];

  const renderSidebar = () => (
    <aside className="w-[316px] bg-white border-r border-slate-200 flex flex-col shadow-sm">
      <div className="px-7 py-7 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-[28px] bg-sky-50 ring-1 ring-sky-100">
            <img src="/logo-gsj.png" alt="Grupo Santa Joana" className="h-10 w-auto object-contain" />
          </div>
          <div>
            <p className="text-[30px] leading-none font-bold tracking-tight text-slate-900">GSJ</p>
            <p className="mt-1 text-sm font-medium text-slate-400">Grupo Santa Joana</p>
          </div>
        </div>
      </div>

      <nav className="px-5 py-6 space-y-3 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = activeMenu === item.name;
          return (
            <button
              key={item.name}
              onClick={() => {
                setActiveMenu(item.name);
                if (item.name !== 'Projetos') setProjectScreen('list');
              }}
              className={classNames(
                'w-full flex items-center gap-4 rounded-[24px] px-4 py-4 text-left transition-all',
                active ? 'bg-slate-50 ring-1 ring-slate-200 shadow-sm' : 'hover:bg-slate-50'
              )}
            >
              <div className={classNames('flex h-12 w-12 items-center justify-center rounded-2xl', menuTone(item.name))}>
                <Icon className="h-5 w-5" />
              </div>
              <span className={classNames('font-semibold text-[15px]', active ? 'text-slate-900' : 'text-slate-700')}>{item.name}</span>
              {active && <div className="ml-auto h-2.5 w-2.5 rounded-full bg-sky-500" />}
            </button>
          );
        })}
      </nav>

      <div className="p-5 border-t border-slate-100">
        <button className="w-full flex items-center gap-4 rounded-[24px] px-4 py-4 text-left text-slate-600 hover:bg-slate-50 transition-all">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
            <LogOut className="h-5 w-5" />
          </div>
          <span className="font-semibold">Sair</span>
        </button>
      </div>
    </aside>
  );

  const renderDashboard = () => (
    <>
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="mt-2 text-lg text-slate-500">Painel executivo do Grupo Santa Joana.</p>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {dashboardCards.map((card) => (
          <div key={card.title} className={classNames('rounded-[30px] border p-6 shadow-sm', card.tone)}>
            <p className="text-sm font-semibold text-slate-500">{card.title}</p>
            <p className="mt-5 text-5xl font-bold tracking-tight text-slate-900">{card.value}</p>
            <p className="mt-3 text-sm text-slate-500">{card.subtitle}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Projetos em destaque</h2>
            <button onClick={() => setActiveMenu('Projetos')} className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
              Ver todos
            </button>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.slice(0, 4).map((project) => {
              const riskMeta = getProjectRiskClass(project);
              return (
                <div
                  key={project.id}
                  className={classNames(
                    'rounded-[26px] border bg-white p-5',
                    riskMeta ? `${riskMeta.border} ${riskMeta.glow}` : 'border-slate-200 shadow-sm'
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xl font-bold text-slate-900">{project.name}</p>
                      <p className="mt-1 text-sm text-slate-500">{project.client}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{project.phase}</span>
                  </div>
                  <div className="mt-5 h-2.5 rounded-full bg-slate-100">
                    <div className="h-2.5 rounded-full bg-violet-600" style={{ width: `${project.progress}%` }} />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-slate-500">Progresso</span>
                    <span className="font-bold text-slate-700">{project.progress}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Riscos por prioridade</h2>
          <div className="mt-6 space-y-5">
            {['Alta', 'Média', 'Baixa'].map((level) => {
              const count = projects.reduce((acc, project) => acc + (project.risks || []).filter((r) => r.level === level).length, 0);
              return (
                <div key={level}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-slate-600">{level}</span>
                    <span className="font-bold text-slate-800">{count}</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100">
                    <div className={classNames('h-3 rounded-full', level === 'Alta' ? 'bg-rose-400' : level === 'Média' ? 'bg-amber-400' : 'bg-emerald-400')} style={{ width: `${Math.min(100, count * 20)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );

  const renderMeuDia = () => (
    <>
      <header className="mb-8 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-5xl font-bold tracking-tight text-slate-900">Olá, Leve!</h1>
          <p className="mt-2 text-lg text-slate-400">Painel diário de acompanhamento</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <label className="text-sm font-semibold text-slate-500">Analista de TI</label>
          <select value={selectedAnalyst} onChange={(e) => setSelectedAnalyst(e.target.value)} className="mt-1 block rounded-xl border border-slate-200 px-3 py-2 outline-none">
            {analysts.map((analyst) => <option key={analyst.id}>{analyst.name}</option>)}
          </select>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.62fr_0.78fr]">
        <div className="space-y-8">
          <section>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckSquare className="h-6 w-6 text-violet-600" />
                <h2 className="text-3xl font-bold text-slate-900">Tarefas de Hoje</h2>
              </div>
              <span className="text-sm font-semibold text-slate-400">{activeTasks.length} restantes</span>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="space-y-4">
                {activeTasks.map((task) => {
                  const relatedProject = projects.find((p) => p.id === task.projectId);
                  const riskMeta = relatedProject ? getProjectRiskClass(relatedProject) : null;
                  return (
                    <div
                      key={task.id}
                      className={classNames(
                        'rounded-[26px] border bg-white p-5 transition',
                        riskMeta
                          ? `${riskMeta.border} ${riskMeta.glow}`
                          : task.source === 'project' && task.needsDeadline
                          ? 'border-rose-300 shadow-[0_0_0_1px_rgba(244,63,94,0.10),0_18px_40px_rgba(244,63,94,0.10)]'
                          : 'border-slate-200 shadow-sm'
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <button onClick={() => toggleTask(task)} className="mt-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-violet-300 bg-white">
                          <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                        </button>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-3 flex-wrap">
                            <div>
                              <span className="block text-lg font-semibold text-slate-800">{task.title}</span>
                              <span className="mt-1 block text-sm text-slate-500">
                                {task.priority} prioridade • {task.due}{task.projectName ? ` • Projeto: ${task.projectName}` : ''}
                              </span>
                            </div>
                            {task.source === 'project' && task.needsDeadline && (
                              <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700">
                                <AlertTriangle className="h-4 w-4" />
                                Incluir prazo
                              </span>
                            )}
                          </div>
                          {task.source === 'project' && (
                            <div className="mt-3 flex items-center gap-3 flex-wrap">
                              <span className="text-sm text-slate-500">Responsável: {task.assignee}</span>
                              <input
                                type="date"
                                value={task.due.startsWith('Prazo:') ? task.due.replace('Prazo: ', '') : ''}
                                onChange={(e) => updateLinkedTaskDeadline(task.projectId, task.activityId, e.target.value)}
                                className={classNames(
                                  'rounded-xl border px-3 py-2 text-sm outline-none',
                                  task.needsDeadline ? 'border-rose-300 bg-white' : 'border-slate-200 bg-slate-50'
                                )}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {completedTasks.length > 0 && (
                  <div className="pt-4">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">Concluídas</p>
                    <div className="space-y-3">
                      {completedTasks.map((task) => (
                        <button key={task.id} onClick={() => toggleTask(task)} className="flex w-full items-start gap-4 rounded-[26px] border border-slate-100 bg-slate-50 p-5 text-left">
                          <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
                            <Check className="h-4 w-4" />
                          </span>
                          <span className="flex-1">
                            <span className="block text-lg text-slate-400 line-through">{task.title}</span>
                            <span className="mt-1 block text-sm text-slate-400">{task.projectName ? `${task.projectName} • ` : ''}{task.due}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-3xl font-bold text-slate-900">Ações Rápidas</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button key={action.label} onClick={action.action} className="rounded-[26px] border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                    <div className={classNames('mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border', action.tone)}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className="text-xl font-semibold text-slate-700">{action.label}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 space-y-4">
              {showTaskForm && (
                <div className="rounded-[24px] border border-violet-200 bg-violet-50 p-5">
                  <p className="mb-3 text-lg font-bold text-violet-800">Adicionar nova tarefa</p>
                  <div className="flex flex-col gap-3 md:flex-row">
                    <input value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} placeholder="Digite a tarefa" className="flex-1 rounded-2xl border border-violet-200 bg-white px-4 py-3 outline-none" />
                    <button onClick={addTask} className="rounded-2xl bg-violet-600 px-5 py-3 font-semibold text-white">Salvar</button>
                  </div>
                </div>
              )}
              {showMeetingForm && (
                <div className="rounded-[24px] border border-blue-200 bg-blue-50 p-5">
                  <p className="mb-3 text-lg font-bold text-blue-800">Adicionar nova reunião</p>
                  <div className="grid gap-3 md:grid-cols-[1fr_140px_120px]">
                    <input value={newMeetingTitle} onChange={(e) => setNewMeetingTitle(e.target.value)} placeholder="Título da reunião" className="rounded-2xl border border-blue-200 bg-white px-4 py-3 outline-none" />
                    <input type="time" value={newMeetingTime} onChange={(e) => setNewMeetingTime(e.target.value)} className="rounded-2xl border border-blue-200 bg-white px-4 py-3 outline-none" />
                    <button onClick={addMeeting} className="rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white">Salvar</button>
                  </div>
                </div>
              )}
              {showNoteForm && (
                <div className="rounded-[24px] border border-amber-200 bg-amber-50 p-5">
                  <p className="mb-3 text-lg font-bold text-amber-800">Adicionar nota</p>
                  <div className="space-y-3">
                    <input value={newNoteTitle} onChange={(e) => setNewNoteTitle(e.target.value)} placeholder="Título da nota" className="w-full rounded-2xl border border-amber-200 bg-white px-4 py-3 outline-none" />
                    <textarea value={newNoteContent} onChange={(e) => setNewNoteContent(e.target.value)} placeholder="Escreva sua anotação" rows={4} className="w-full rounded-2xl border border-amber-200 bg-white px-4 py-3 outline-none" />
                    <button onClick={addNote} className="rounded-2xl bg-amber-500 px-5 py-3 font-semibold text-white">Salvar</button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <CalendarDays className="h-6 w-6 text-violet-600" />
              <h2 className="text-3xl font-bold text-slate-900">Reuniões</h2>
            </div>
            <div className="space-y-3">
              {meetings.map((meeting) => (
                <div key={meeting.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-lg font-semibold text-slate-800">{meeting.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{meeting.time} • {meeting.room}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <FileText className="h-6 w-6 text-amber-500" />
              <h2 className="text-3xl font-bold text-slate-900">Minhas Notas</h2>
            </div>
            <div className="space-y-4">
              {notes.map((note) => (
                <div key={note.id} className="rounded-[24px] border border-slate-200 bg-white p-5">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xl font-bold text-slate-800">{note.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{note.date}</p>
                    </div>
                    <button onClick={() => removeNote(note.id)} className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-rose-500">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-sm leading-7 text-slate-600">{note.content}</p>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </>
  );

  const renderProjectList = () => (
    <>
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Projetos</h1>
          <p className="mt-2 text-lg text-slate-500">Cards no estilo flutuante, próximos ao layout da referência.</p>
        </div>
        <button onClick={openNewProjectScreen} className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-violet-700">
          <Plus className="h-5 w-5" />
          Novo Projeto
        </button>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => {
          const riskMeta = getProjectRiskClass(project);
          return (
            <div
              key={project.id}
              className={classNames(
                'overflow-hidden rounded-[30px] border bg-white transition hover:-translate-y-0.5',
                riskMeta ? `${riskMeta.border} ${riskMeta.glow}` : 'border-slate-200 shadow-sm'
              )}
            >
              <div className="p-6">
                <div className="mb-4 flex items-center gap-2 flex-wrap">
                  <span className={classNames('rounded-full px-3 py-1 text-sm font-bold', project.priority === 'Alta' ? 'bg-orange-100 text-orange-700' : project.priority === 'Média' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600')}>
                    {project.priority}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-600">{project.phase}</span>
                  {!!(project.risks || []).length && (
                    <span className={classNames('rounded-full border px-3 py-1 text-sm font-bold', riskMeta?.badge)}>
                      {(project.risks || []).length} risco(s)
                    </span>
                  )}
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[28px] leading-tight font-bold text-slate-900">{project.name}</h3>
                    <p className="mt-3 text-base text-slate-500">{project.client}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => openEditProjectScreen(project)} className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                      <Pencil className="h-5 w-5" />
                    </button>
                    <button onClick={() => deleteProject(project.id)} className="rounded-xl p-2 text-rose-400 hover:bg-rose-50 hover:text-rose-600">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <p className="mt-5 min-h-[72px] text-base leading-7 text-slate-500">{project.observation || 'Sem resumo'}</p>

                <div className="mt-6 flex items-center justify-between text-sm">
                  <span className="text-slate-500">PO: {project.po}</span>
                  <span className="font-semibold text-slate-500">Prazo final: {project.endDate || '-'}</span>
                </div>

                <div className="mt-5 h-2.5 rounded-full bg-slate-100">
                  <div className="h-2.5 rounded-full bg-violet-600" style={{ width: `${project.progress}%` }} />
                </div>
              </div>

              <div className="border-t border-slate-100 bg-slate-50 px-6 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Progresso</span>
                  <span className="font-bold text-slate-700">{project.progress}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );

  const renderProjectForm = () => (
    <>
      <header className="mb-8 flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <button onClick={() => setProjectScreen('list')} className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{editingProjectId ? 'Editar Projeto' : 'Novo Projeto'}</h1>
            <p className="mt-2 text-slate-500 text-lg">Preencha os dados completos do projeto.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setProjectScreen('list')} className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700">Cancelar</button>
          <button onClick={saveProject} className="rounded-2xl bg-violet-600 px-5 py-3 font-semibold text-white">Salvar projeto</button>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-500">Nome</label>
              <input value={projectForm.name} onChange={(e) => setProjectForm((current) => ({ ...current, name: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Nome do projeto" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-500">Cliente (Demandante)</label>
              <input value={projectForm.client} onChange={(e) => setProjectForm((current) => ({ ...current, client: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Cliente demandante" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-500">Prioridade</label>
              <select value={projectForm.priority} onChange={(e) => setProjectForm((current) => ({ ...current, priority: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                <option>Baixa</option><option>Média</option><option>Alta</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-500">Responsáveis</label>
              <div className="grid gap-3 md:grid-cols-2">
                {analysts.map((analyst) => (
                  <label key={analyst.id} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <input type="checkbox" checked={projectForm.responsibles.includes(analyst.name)} onChange={() => toggleResponsible(analyst.name)} className="h-4 w-4" />
                    <span className="font-medium text-slate-700">{analyst.name}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-500">Fase</label>
              <select value={projectForm.phase} onChange={(e) => setProjectForm((current) => ({ ...current, phase: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                <option>Planejamento</option><option>Em andamento</option><option>Em revisão</option><option>Concluído</option><option>Parado e bloqueado</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-500">PO</label>
              <select value={projectForm.po} onChange={(e) => setProjectForm((current) => ({ ...current, po: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                {analysts.map((analyst) => <option key={analyst.id}>{analyst.name}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-500">Data Inicial</label>
              <input type="date" value={projectForm.startDate} onChange={(e) => setProjectForm((current) => ({ ...current, startDate: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-500">Data Final</label>
              <input type="date" value={projectForm.endDate} onChange={(e) => setProjectForm((current) => ({ ...current, endDate: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-500">Progresso por %</label>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-500">
                  <span>Calculado pelas micro atividades</span>
                  <span>{projectForm.activities.length ? calcProgress(projectForm.activities) : projectForm.progress}%</span>
                </div>
                <input type="range" min="0" max="100" value={projectForm.activities.length ? calcProgress(projectForm.activities) : projectForm.progress} onChange={(e) => setProjectForm((current) => ({ ...current, progress: Number(e.target.value) }))} className="w-full" disabled={projectForm.activities.length > 0} />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-500">Observação</label>
              <textarea value={projectForm.observation} onChange={(e) => setProjectForm((current) => ({ ...current, observation: e.target.value }))} rows={5} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Observações do projeto" />
            </div>
          </div>
        </section>

        <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-slate-800">Micro atividades</h2>
            <p className="mt-1 text-sm text-slate-500">Ao criar micro atividades, elas são vinculadas automaticamente em Minhas tarefas.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="space-y-3">
              <input value={newActivityTitle} onChange={(e) => setNewActivityTitle(e.target.value)} placeholder="Nome da micro atividade" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none" />
              <select value={newActivityAssignee} onChange={(e) => setNewActivityAssignee(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none">
                {analysts.map((analyst) => <option key={analyst.id}>{analyst.name}</option>)}
              </select>
              <button onClick={addProjectActivity} className="w-full rounded-2xl bg-violet-600 px-5 py-3 font-semibold text-white">Adicionar micro atividade</button>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {projectForm.activities.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-slate-400">Nenhuma micro atividade cadastrada.</div>
            ) : (
              projectForm.activities.map((activity) => (
                <div key={activity.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex items-start gap-3">
                    <button onClick={() => toggleProjectFormActivity(activity.id)} className={classNames('mt-1 h-5 w-5 rounded-full border-2', activity.done ? 'border-emerald-500 bg-emerald-500' : 'border-violet-400 bg-white')} />
                    <div className="flex-1">
                      <p className={classNames('text-base font-semibold', activity.done ? 'text-slate-400 line-through' : 'text-slate-800')}>{activity.title}</p>
                      <p className="mt-1 text-sm text-slate-500">Responsável: {activity.assignee}</p>
                      <div className="mt-3 flex items-center gap-3 flex-wrap">
                        <input type="date" value={activity.dueDate} onChange={(e) => updateProjectActivityDeadline(activity.id, e.target.value)} className={classNames('rounded-xl border px-3 py-2 text-sm outline-none', activity.needsDeadline ? 'border-rose-300 bg-rose-50' : 'border-slate-200 bg-slate-50')} />
                        {activity.needsDeadline && <span className="text-xs font-bold text-rose-600">Definir prazo</span>}
                      </div>
                    </div>
                    <button onClick={() => removeProjectActivity(activity.id)} className="rounded-xl p-2 text-rose-400 hover:bg-rose-50 hover:text-rose-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </>
  );

  const renderProjects = () => (projectScreen === 'form' ? renderProjectForm() : renderProjectList());

  const renderTasks = () => {
    const taskCards = combinedTasks.map((task, index) => {
      const taskNumber = String(index + 1).padStart(4, '0');
      const statusLabel = task.done ? 'Concluída' : task.needsDeadline ? 'Pendente' : 'Em andamento';
      const statusTone = task.done ? 'bg-emerald-100 text-emerald-700' : task.needsDeadline ? 'bg-slate-100 text-slate-600' : 'bg-sky-100 text-sky-700';
      const priorityTone = task.priority === 'Alta' ? 'bg-orange-100 text-orange-700' : task.priority === 'Média' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600';
      const borderTone = task.priority === 'Alta' ? 'border-l-orange-400' : 'border-l-amber-400';
      return { ...task, taskCode: `Task-${taskNumber}`, statusLabel, statusTone, priorityTone, borderTone };
    });

    return (
      <>
        <header className="mb-8 flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
              <ClipboardList className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Tarefas</h1>
              <p className="mt-1 text-lg text-slate-500">Cards próximos ao layout de referência • {taskCards.length} itens</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <label className="text-sm font-semibold text-slate-500">Analista de TI</label>
            <select value={selectedAnalyst} onChange={(e) => setSelectedAnalyst(e.target.value)} className="mt-1 block rounded-xl border border-slate-200 px-3 py-2 outline-none">
              {analysts.map((analyst) => <option key={analyst.id}>{analyst.name}</option>)}
            </select>
          </div>
        </header>

        <section className="mb-6 rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 xl:flex-row">
            <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-3 text-slate-400">
                <Search className="h-5 w-5" />
                <input placeholder="Buscar por nome, projeto ou número..." className="w-full bg-transparent text-base outline-none placeholder:text-slate-400" />
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-sm"><Grip className="h-5 w-5" /></button>
              <button className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500"><List className="h-5 w-5" /></button>
              <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-600 inline-flex items-center gap-2"><Filter className="h-4 w-4" />Filtros</button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {taskCards.map((task) => {
            const relatedProject = projects.find((project) => project.id === task.projectId);
            const projectRisk = relatedProject ? getProjectRiskClass(relatedProject) : null;
            return (
              <div
                key={task.id}
                className={classNames(
                  'overflow-hidden rounded-[30px] border border-l-4 bg-white',
                  projectRisk ? `${projectRisk.border} ${projectRisk.glow}` : `border-slate-200 ${task.borderTone} shadow-sm`
                )}
              >
                <div className="p-5">
                  <div className="mb-4 flex items-center gap-2 flex-wrap">
                    <span className={classNames('rounded-full px-3 py-1 text-sm font-bold', task.priorityTone)}>{task.priority}</span>
                    <span className={classNames('rounded-full px-3 py-1 text-sm font-bold', task.statusTone)}>{task.statusLabel}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className={classNames('text-[30px] leading-tight font-bold', task.done ? 'text-slate-400 line-through' : 'text-slate-900')}>
                        {task.title}
                      </h3>
                      <p className="mt-2 text-base text-slate-500">{task.projectName || 'Projeto avulso'}</p>
                    </div>
                    <button onClick={() => toggleTask(task)} className={classNames('mt-1 flex h-6 w-6 items-center justify-center rounded-full border-2', task.done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-violet-400 bg-white')}>
                      {task.done && <Check className="h-4 w-4" />}
                    </button>
                  </div>

                  <div className="mt-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-base text-slate-500">
                        {task.source === 'project' && task.due.startsWith('Prazo:') ? task.due.replace('Prazo: ', '') : task.due}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-slate-400">{task.taskCode}</p>
                  </div>

                  {task.source === 'project' && (
                    <div className="mt-4">
                      <p className="text-sm text-slate-500">Responsável: {task.assignee}</p>
                      <div className="mt-3 flex items-center gap-3 flex-wrap">
                        <input type="date" value={task.due.startsWith('Prazo:') ? task.due.replace('Prazo: ', '') : ''} onChange={(e) => updateLinkedTaskDeadline(task.projectId, task.activityId, e.target.value)} className={classNames('rounded-xl border px-3 py-2 text-sm outline-none', task.needsDeadline ? 'border-rose-300 bg-rose-50' : 'border-slate-200 bg-slate-50')} />
                        {task.needsDeadline && <span className="text-xs font-bold text-rose-600">Incluir prazo</span>}
                      </div>
                    </div>
                  )}
                </div>
                <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-sm text-slate-500">Tarefa do projeto</div>
              </div>
            );
          })}
        </section>
      </>
    );
  };

  const renderTimeline = () => {
    const selectedProject = projects.find((project) => project.id === selectedTimelineProjectId) || projects[0];
    const days = Array.from({ length: 31 }, (_, i) => i + 1);

    const dateToDay = (value) => {
      if (!value) return null;
      const d = new Date(`${value}T00:00:00`);
      if (Number.isNaN(d.getTime())) return null;
      return d.getDate();
    };

    const projectStart = dateToDay(selectedProject?.startDate) || 1;
    const projectEnd = dateToDay(selectedProject?.endDate) || 31;

    return (
      <>
        <header className="mb-8 flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Timeline</h1>
            <p className="mt-2 text-lg text-slate-500">Refinada para leitura visual mais próxima da referência.</p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <button className="rounded-xl p-2 hover:bg-slate-100"><ChevronLeft className="h-5 w-5 text-slate-600" /></button>
            <span className="min-w-[140px] text-center text-lg font-semibold text-slate-800 capitalize">março de 2026</span>
            <button className="rounded-xl p-2 hover:bg-slate-100"><ChevronRight className="h-5 w-5 text-slate-600" /></button>
          </div>
        </header>

        <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Timeline do Projeto</h2>
              <p className="mt-2 text-slate-500">Cabeçalho diagonal e faixas horizontais para leitura de prazo.</p>
            </div>

            <select value={selectedProject?.id || ''} onChange={(e) => setSelectedTimelineProjectId(Number(e.target.value))} className="w-[320px] max-w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium text-slate-700 outline-none">
              {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
            </select>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Projeto</p><p className="mt-1 text-lg font-bold text-slate-900">{selectedProject?.name}</p></div>
            <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Cliente</p><p className="mt-1 text-lg font-bold text-slate-900">{selectedProject?.client}</p></div>
            <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Fase</p><p className="mt-1 text-lg font-bold text-slate-900">{selectedProject?.phase}</p></div>
            <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Progresso</p><p className="mt-1 text-lg font-bold text-slate-900">{selectedProject?.progress}%</p></div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[1500px]">
              <div className="grid border-b border-slate-100" style={{ gridTemplateColumns: `300px repeat(${days.length}, minmax(30px, 1fr))` }}>
                <div className="px-6 py-4 text-sm font-bold uppercase tracking-wide text-slate-400">Atividade</div>
                {days.map((day) => (
                  <div key={day} className="relative flex h-20 items-end justify-center border-l border-slate-100">
                    <div className="absolute bottom-5 h-10 w-px -rotate-45 bg-slate-200" />
                    <span className="-rotate-45 text-xs font-semibold text-slate-400">{day}</span>
                  </div>
                ))}
              </div>

              <div className="grid border-b border-slate-100 bg-slate-50" style={{ gridTemplateColumns: `300px repeat(${days.length}, minmax(30px, 1fr))` }}>
                <div className="px-6 py-5 text-base font-semibold text-slate-700">Faixa do Projeto</div>
                {days.map((day) => (
                  <div key={`project-${day}`} className="border-l border-slate-100 px-1 py-5">
                    {day >= projectStart && day <= projectEnd && <div className="h-5 rounded-full bg-violet-200" />}
                  </div>
                ))}
              </div>

              {selectedProject?.activities?.map((activity) => {
                const point = dateToDay(activity.dueDate);
                return (
                  <div key={activity.id} className="grid border-b border-slate-100" style={{ gridTemplateColumns: `300px repeat(${days.length}, minmax(30px, 1fr))` }}>
                    <div className="px-6 py-5">
                      <p className={classNames('text-base font-semibold', activity.done ? 'line-through text-slate-400' : 'text-slate-800')}>
                        {activity.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">{activity.assignee}</p>
                    </div>
                    {days.map((day) => (
                      <div key={`${activity.id}-${day}`} className="border-l border-slate-100 px-1 py-5">
                        {point === day && (
                          <div className={classNames('h-6 rounded-full', activity.done ? 'bg-emerald-400' : 'bg-violet-500')} />
                        )}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </>
    );
  };

  const renderRiskMatrix = () => {
    const allRisks = projects.flatMap((project) => (project.risks || []).map((risk) => ({ ...risk, projectId: project.id })));
    return (
      <>
        <header className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">Matriz de Riscos</h1>
          <p className="mt-2 text-lg text-slate-500">Análise e mitigação com sinalização visual por projeto.</p>
        </header>

        <div className="grid gap-6 xl:grid-cols-[390px_1fr]">
          <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Calculadora de Risco</h2>
            <div className="mt-4 border-t border-slate-100 pt-5 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">Projeto</label>
                <select value={selectedRiskProject?.id || ''} onChange={(e) => { setSelectedRiskProjectId(Number(e.target.value)); setSelectedRiskTaskId(''); }} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                  {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">Task</label>
                <select value={selectedRiskTaskId} onChange={(e) => setSelectedRiskTaskId(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                  <option value="">Selecione uma atividade</option>
                  {riskTasksForSelectedProject.map((activity) => <option key={activity.id} value={activity.id}>{activity.title}</option>)}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">Probabilidade (1-5)</label>
                <input type="range" min="1" max="5" value={riskProbability} onChange={(e) => setRiskProbability(Number(e.target.value))} className="w-full" />
                <div className="mt-1 text-sm text-slate-500">Valor selecionado: {riskProbability}</div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">Severidade (1-15)</label>
                <input type="range" min="1" max="15" value={riskSeverity} onChange={(e) => setRiskSeverity(Number(e.target.value))} className="w-full" />
                <div className="mt-1 text-sm text-slate-500">Valor selecionado: {riskSeverity}</div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5 text-center">
                <p className="text-sm text-slate-500">Nível Calculado</p>
                <div className={classNames('mt-3 inline-flex rounded-2xl border px-4 py-2 text-3xl font-bold', calculatedRisk.badge)}>
                  {calculatedRisk.label} ({calculatedRisk.score})
                </div>
              </div>

              <button onClick={registerRisk} className="w-full rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">Registrar Risco</button>
            </div>
          </section>

          <section className="rounded-[30px] border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="grid grid-cols-4 gap-4 border-b border-slate-100 bg-slate-50 px-6 py-4 text-sm font-bold uppercase tracking-wide text-slate-500">
              <span>Task</span><span>Projeto</span><span>Severidade</span><span>Ação</span>
            </div>
            <div className="divide-y divide-slate-100">
              {allRisks.length === 0 ? (
                <div className="p-10 text-center text-slate-400">Nenhum risco registrado.</div>
              ) : (
                allRisks.map((risk) => {
                  const riskVisual = getRiskMeta(risk.probability, risk.severity);
                  return (
                    <div key={risk.id} className={classNames('grid grid-cols-4 gap-4 px-6 py-4 border-l-4', riskVisual.border)}>
                      <div className="font-semibold text-slate-800">{risk.taskTitle}</div>
                      <div className="text-slate-600">{risk.projectName}</div>
                      <div><span className={classNames('inline-flex rounded-full border px-3 py-1 text-sm font-bold', riskVisual.badge)}>{risk.level} ({risk.score})</span></div>
                      <div><button onClick={() => removeRisk(risk.projectId, risk.id)} className="rounded-xl px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50">Excluir</button></div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>
      </>
    );
  };

  const renderMeetings = () => (
    <div className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">
      <h1 className="text-4xl font-bold text-slate-800">Reuniões</h1>
      <p className="mt-4 text-lg text-slate-500">Módulo preparado para integração com agenda corporativa.</p>
    </div>
  );

  const renderTimeReports = () => (
    <>
      <header className="mb-8 flex items-start justify-between gap-4 flex-wrap">
        <div><h1 className="text-4xl font-bold tracking-tight">Relatório de Tempo</h1></div>
        <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
          {['Semanal', 'Mensal'].map((mode) => (
            <button key={mode} onClick={() => setTimeReportMode(mode)} className={classNames('rounded-xl px-5 py-2.5 text-base font-semibold transition', timeReportMode === mode ? 'bg-slate-100 text-slate-800' : 'text-slate-400')}>
              {mode}
            </button>
          ))}
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.6fr]">
        <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Produtividade</h2>
          <div className="mt-8 flex h-[260px] items-end justify-between gap-4">
            {productivityBars.map((item) => (
              <div key={item.label} className="flex flex-1 flex-col items-center justify-end gap-3">
                <div className="text-sm font-semibold text-slate-500">{item.hours}h</div>
                <div className="flex w-full items-end justify-center rounded-2xl bg-slate-50 px-3" style={{ height: '200px' }}>
                  <div className="w-full rounded-t-2xl bg-violet-500/80" style={{ height: `${(item.hours / maxProductivity) * 170}px` }} />
                </div>
                <div className="text-sm font-semibold text-slate-400">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Resumo por Projeto</h2>
          <div className="mt-6 space-y-6">
            {projectReportSummary.map((project) => (
              <div key={project.id}>
                <div className="mb-2 flex items-center justify-between gap-3 text-base">
                  <span className="text-slate-600">{project.name}</span>
                  <span className="font-bold text-slate-800">{project.worked}h / {project.estimated}h</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100">
                  <div className="h-2.5 rounded-full bg-slate-300" style={{ width: `${project.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-6 overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-4 gap-4 border-b border-slate-100 bg-slate-50 px-6 py-4 text-sm font-bold uppercase tracking-wide text-slate-500">
          <span>Tarefa</span><span>Responsável</span><span>Status</span><span className="text-right">Horas</span>
        </div>

        <div className="divide-y divide-slate-100">
          {reportTasks.length === 0 ? (
            <div className="p-10 text-center text-slate-400">Nenhum lançamento de horas disponível.</div>
          ) : (
            reportTasks.map((task) => (
              <div key={task.id} className="grid grid-cols-4 gap-4 px-6 py-5">
                <div><p className="text-2xl font-bold text-slate-700">{task.title}</p><p className="mt-1 text-sm text-slate-500">{task.projectName}</p></div>
                <div className="flex items-center gap-3 text-slate-500"><div className="h-8 w-8 rounded-full bg-slate-100" /><span className="text-lg">{task.responsible}</span></div>
                <div><span className={classNames('inline-flex rounded-full px-3 py-1 text-sm font-semibold', task.status === 'Concluído' ? 'bg-emerald-100 text-emerald-700' : task.status === 'Pendente Prazo' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700')}>{task.status}</span></div>
                <div className="text-right text-xl font-bold text-slate-500">{task.workedHours.toFixed(2)}h <span className="text-slate-300">/</span> {task.estimatedHours.toFixed(2)}h</div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );

  const renderResources = () => {
    const groups = ['Projetos', 'Sistemas', 'Infraestrutura', 'BI', 'Outros'];
    return (
      <>
        <header className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">Recursos</h1>
          <p className="mt-2 text-lg text-slate-500">Inclusão e gestão de analistas e gestores por área.</p>
        </header>

        <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
          <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Novo Recurso</h2>
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-500">Nome</label>
                <input value={resourceForm.name} onChange={(e) => setResourceForm((current) => ({ ...current, name: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none" placeholder="Nome do colaborador" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-500">Área</label>
                <select value={resourceForm.area} onChange={(e) => setResourceForm((current) => ({ ...current, area: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                  {groups.map((group) => <option key={group}>{group}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-500">Perfil</label>
                <select value={resourceForm.role} onChange={(e) => setResourceForm((current) => ({ ...current, role: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none">
                  <option>Analista</option><option>Gestor</option>
                </select>
              </div>
              <button onClick={addResource} className="w-full rounded-2xl bg-violet-600 px-5 py-3 font-semibold text-white">Adicionar recurso</button>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {analysts.map((resource) => {
              const AreaIcon = areaIcon(resource.area);
              return (
                <div key={resource.id} className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                      <AreaIcon className="h-5 w-5" />
                    </div>
                    <button onClick={() => deleteResource(resource.id)} className="rounded-xl p-2 text-rose-400 hover:bg-rose-50 hover:text-rose-600">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{resource.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{resource.area}</p>
                  <div className="mt-4 inline-flex rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">{resource.role}</div>
                </div>
              );
            })}
          </section>
        </div>
      </>
    );
  };

  const renderContent = () => {
    switch (activeMenu) {
      case 'Dashboard': return renderDashboard();
      case 'Meu Dia': return renderMeuDia();
      case 'Projetos': return renderProjects();
      case 'Tarefas': return renderTasks();
      case 'Timeline': return renderTimeline();
      case 'Gestão de Riscos': return renderRiskMatrix();
      case 'Reuniões': return renderMeetings();
      case 'Relatórios de Tempo': return renderTimeReports();
      case 'Recursos': return renderResources();
      default: return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="flex min-h-screen">
        {renderSidebar()}
        <main className="flex-1 p-8">{renderContent()}</main>
      </div>
    </div>
  );
}
