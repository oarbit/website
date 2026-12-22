import { type FC, useCallback, useEffect, useState } from 'react';
import { LuCheck, LuCopy } from 'react-icons/lu';

// styles
import styles from './CodeBlock.module.css';

// types
import type { Props } from './types';

// utilities
import { copyText } from './utilities';

const CodeBlock: FC<Props> = ({ code, filename }) => {
  const [status, setStatus] = useState<'copied' | 'failed' | 'idle'>('idle');
  const onCopyClick = useCallback(async () => {
    setStatus((await copyText(code)) ? 'copied' : 'failed');
  }, [code]);

  useEffect(() => {
    if (status === 'idle') {
      return;
    }

    const timeout = window.setTimeout(() => setStatus('idle'), 2000);

    return () => window.clearTimeout(timeout);
  }, [status]);

  return (
    <div className={styles.root}>
      <div className={styles.bar}>
        <p className={styles.filename}>{filename}</p>

        <button className={styles.button} onClick={() => void onCopyClick()} type="button">
          {status === 'copied' && <LuCheck aria-hidden="true" focusable="false" size={14} />}
          {status !== 'copied' && <LuCopy aria-hidden="true" focusable="false" size={14} />}
          {status === 'copied' && 'Copied'}
          {status === 'failed' && 'Press Ctrl+C'}
          {status === 'idle' && 'Copy'}
        </button>
      </div>

      <pre aria-label={filename} className={styles.code} tabIndex={0}>
        <code>{code}</code>
      </pre>

      <span aria-live="polite" className={styles.status} role="status">
        {status === 'copied' ? `${filename} copied to the clipboard` : ''}
      </span>
    </div>
  );
};

CodeBlock.displayName = 'CodeBlock';

export default CodeBlock;
