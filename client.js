window.__ModuleLoader__.load({
  id: 'dsh-goal-inline',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useRef, useState } = React;

    const NS = 'goal-inline';

    const zh = {
      'chip.label': '目标',
      'chip.on.title': '目标模式已开启：发送后这条内容会成为持续目标并自动多轮推进；再次点击关闭',
      'chip.off.title': '把这条消息设为持续目标：开启后发送的内容会作为目标自动多轮推进',
      'chip.disabled': '当前输入暂不可编辑',
      'status.active': '目标 {round}/{max} 轮',
      'status.active.title': '持续目标进行中：{objective}',
      'status.paused': '目标已暂停',
      'status.paused.title': '目标已暂停：{objective}',
      'status.blocked': '目标已阻塞',
      'status.blocked.title': '目标已阻塞：{objective}',
      'action.pause': '暂停目标',
      'action.resume': '继续目标',
      'action.complete': '完成目标',
      'action.clear': '清除目标',
      'error.unknown': '操作失败',
    };

    const en = {
      'chip.label': 'Goal',
      'chip.on.title': 'Goal mode is on: sending turns this message into a persistent goal driven across rounds; click again to turn off',
      'chip.off.title': 'Make this message a persistent goal: once on, what you send becomes a goal that keeps running across rounds',
      'chip.disabled': 'The composer is not editable right now',
      'status.active': 'Goal {round}/{max} rounds',
      'status.active.title': 'Goal running: {objective}',
      'status.paused': 'Goal paused',
      'status.paused.title': 'Goal paused: {objective}',
      'status.blocked': 'Goal blocked',
      'status.blocked.title': 'Goal blocked: {objective}',
      'action.pause': 'Pause goal',
      'action.resume': 'Resume goal',
      'action.complete': 'Complete goal',
      'action.clear': 'Clear goal',
      'error.unknown': 'Action failed',
    };

    const CSS = [
      '.gi-wrap{display:inline-flex;align-items:center;gap:4px;min-width:0}',
      '.gi-chip{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 10px;border:none;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-secondary);font-size:13px;font-weight:500;line-height:20px;white-space:nowrap;cursor:pointer;font-family:inherit}',
      '.gi-chip:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.gi-chip[aria-pressed="true"]{background:var(--dsw-alias-state-business-tertiary);color:var(--dsw-alias-state-business-primary)}',
      '.gi-chip[aria-pressed="true"]:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-state-business-tertiary),var(--dsw-alias-state-business-primary) 6%)}',
      '.gi-chip:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}',
      '.gi-chip:disabled{opacity:.55;cursor:default}',
      '.gi-status{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 10px;border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-state-business-tertiary);color:var(--dsw-alias-state-business-primary);font-size:13px;font-weight:500;line-height:20px;white-space:nowrap;max-width:280px}',
      '.gi-status[data-phase="paused"],.gi-status[data-phase="blocked"]{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary)}',
      '.gi-status-text{overflow:hidden;text-overflow:ellipsis}',
      '.gi-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:none;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}',
      '.gi-iconbtn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
      '.gi-iconbtn:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}',
      '.gi-iconbtn:disabled{opacity:.55;cursor:default}',
      '.gi-glyph{display:inline-flex;flex:none;width:14px;height:14px}',
      '.gi-error{color:var(--dsw-alias-state-error-primary);font-size:12px;line-height:18px;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    ].join('\n');

    function TargetIcon(props) {
      return h('svg', {
        className: props.className, viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none', 'aria-hidden': true,
      },
        h('circle', { cx: 8, cy: 8, r: 5.25, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('circle', { cx: 8, cy: 8, r: 1.6, fill: 'currentColor' })
      );
    }

    function PauseIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none', 'aria-hidden': true },
        h('rect', { x: 4.2, y: 3.2, width: 2.4, height: 9.6, rx: 0.8, fill: 'currentColor' }),
        h('rect', { x: 9.4, y: 3.2, width: 2.4, height: 9.6, rx: 0.8, fill: 'currentColor' })
      );
    }

    function PlayIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M5 3.4v9.2c0 .5.5.8.9.5l6.6-4.6c.4-.3.4-.8 0-1.1L5.9 2.9c-.4-.3-.9 0-.9.5Z', fill: 'currentColor' })
      );
    }

    function CheckIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M3.2 8.4l3 3 6.6-6.8', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' })
      );
    }

    function CloseIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M4 4l8 8M12 4l-8 8', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' })
      );
    }

    function IconButton(props) {
      return h('button', {
        type: 'button',
        className: 'gi-iconbtn',
        'aria-label': props.label,
        title: props.label,
        disabled: props.disabled,
        onClick: props.onClick,
      }, props.children);
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote:goals'],

      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'goal-inline: dictionaries');

        function GoalChip(props) {
          const { useProjection, useInput, inputActions, t, sessionId } = props;
          const projection = useProjection('goal');
          const draft = useInput((s) => s.draft);
          const phase = useInput((s) => s.phase);
          const [busy, setBusy] = useState(false);
          const [error, setError] = useState(null);
          const aliveRef = useRef(true);

          useEffect(() => {
            aliveRef.current = true;
            return () => { aliveRef.current = false; };
          }, []);

          const current = projection && typeof projection === 'object' ? projection : null;
          const goal = current && current.goal ? current.goal : null;
          const statusPhase = goal && (goal.phase === 'active' || goal.phase === 'paused' || goal.phase === 'blocked')
            ? goal.phase : null;

          useEffect(() => {
            setError(null);
          }, [statusPhase]);

          const runAction = (verb) => {
            if (busy || !goal) return;
            setBusy(true);
            setError(null);
            const ref = { id: goal.id, revision: goal.revision };
            Promise.resolve()
              .then(() => ctx.remote.goals[verb](sessionId, ref))
              .then((result) => {
                if (!aliveRef.current) return;
                setBusy(false);
                if (result && result.ok === false) {
                  setError((result.error && result.error.message) || t('error.unknown'));
                }
              }, (reason) => {
                if (!aliveRef.current) return;
                setBusy(false);
                setError(reason instanceof Error ? reason.message : String(reason));
              });
          };

          const rawDraft = String(draft || '');
          const trimmed = rawDraft.replace(/^\s+/, '');
          const goalMode = /^\/goal(?:\s|$)/.test(trimmed);
          const locked = phase !== 'plain';
          const otherCommand = !goalMode && trimmed.startsWith('/');

          const toggle = () => {
            if (locked || otherCommand) return;
            if (goalMode) {
              inputActions.setDraft(rawDraft.replace(/^\s*\/goal\s*/, ''));
            } else {
              inputActions.setDraft(trimmed ? '/goal ' + trimmed : '/goal ');
            }
          };

          if (statusPhase) {
            const round = typeof current.roundsStarted === 'number' ? current.roundsStarted : 0;
            const max = goal.maxGoalRounds;
            const label = statusPhase === 'active'
              ? t('status.active', { round: String(round), max: String(max) })
              : statusPhase === 'paused' ? t('status.paused') : t('status.blocked');
            const titleKey = statusPhase === 'active'
              ? 'status.active.title' : statusPhase === 'paused' ? 'status.paused.title' : 'status.blocked.title';

            return h(React.Fragment, null,
              h('style', { key: 'style' }, CSS),
              h('span', { className: 'gi-wrap' },
                h('span', {
                  className: 'gi-status',
                  'data-phase': statusPhase,
                  title: t(titleKey, { objective: goal.objective }),
                },
                  h(TargetIcon, { className: 'gi-glyph' }),
                  h('span', { className: 'gi-status-text' }, label)
                ),
                statusPhase === 'active'
                  ? h(IconButton, { key: 'pause', label: t('action.pause'), disabled: busy, onClick: () => runAction('pause') }, h(PauseIcon))
                  : h(IconButton, { key: 'resume', label: t('action.resume'), disabled: busy, onClick: () => runAction('resume') }, h(PlayIcon)),
                statusPhase === 'active'
                  ? h(IconButton, { key: 'complete', label: t('action.complete'), disabled: busy, onClick: () => runAction('complete') }, h(CheckIcon))
                  : h(IconButton, { key: 'clear', label: t('action.clear'), disabled: busy, onClick: () => runAction('clear') }, h(CloseIcon)),
                error !== null ? h('span', { className: 'gi-error', role: 'status', title: error }, error) : null
              )
            );
          }

          return h(React.Fragment, null,
            h('style', { key: 'style' }, CSS),
            h('span', { className: 'gi-wrap' },
              h('button', {
                type: 'button',
                className: 'gi-chip',
                'aria-pressed': goalMode,
                'aria-label': t('chip.label'),
                title: locked ? t('chip.disabled') : goalMode ? t('chip.on.title') : t('chip.off.title'),
                disabled: locked || otherCommand || busy,
                onClick: toggle,
              },
                h(TargetIcon, { className: 'gi-glyph' }),
                h('span', null, t('chip.label'))
              ),
              error !== null ? h('span', { className: 'gi-error', role: 'status', title: error }, error) : null
            )
          );
        }

        ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
          name: 'conversation.input.left',
          id: 'goal-inline',
          order: 10,
          locale: NS,
        }, GoalChip));
      },
    };
  },
});
