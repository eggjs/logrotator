import path from 'node:path';

interface LoggerTransport {
  options: {
    file: string;
  };
}

/**
 * Resolve a logger transport file against the configured logger directory.
 * egg-logger already prefixes relative transport files with logger.dir, which
 * can still leave them relative when logger.dir itself is relative.
 */
function resolveLoggerFile(file: string, logDir: string) {
  if (path.isAbsolute(file)) {
    return file;
  }

  const relativePath = path.relative(logDir, file);
  const isWithinLogDir =
    relativePath === '' ||
    (relativePath !== '..' &&
      !relativePath.startsWith(`..${path.sep}`) &&
      !path.isAbsolute(relativePath));

  return isWithinLogDir ? file : path.join(logDir, file);
}

/**
 * Walk all logger files from loggers
 */
function walkLoggerFile(
  loggers: Record<string, Map<string, LoggerTransport>>
) {
  const files: string[] = [];
  for (const registeredLogger of Object.values(loggers)) {
    for (const transport of registeredLogger.values()) {
      const file = transport.options.file;
      if (file) {
        files.push(file);
      }
    }
  }
  return files;
}

export { resolveLoggerFile, walkLoggerFile };
