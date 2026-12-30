.. _wsctl_compliance-export_list:

wsctl compliance-export list
----------------------------

List compliance export jobs, sorted by creation date descending (newest first)

Synopsis
~~~~~~~~


List compliance export jobs, sorted by creation date descending (newest first)

::

  wsctl compliance-export list [flags]

Options
~~~~~~~

::

      --all[=true|false]    Fetch all compliance export jobs. --page flag will be ignored if provided
  -h, --help[=true|false]   help for list
      --page int            Page number to fetch for the list of compliance export jobs
      --per-page int        Number of compliance export jobs to be fetched (default 200)

Options inherited from parent commands
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

::

      --config string                             path to the configuration file (default "$XDG_CONFIG_HOME/wsctl/config")
      --disable-pager[=true|false]                disables paged output
      --insecure-sha1-intermediate[=true|false]   allows to use insecure TLS protocols, such as SHA-1
      --insecure-tls-version[=true|false]         allows to use TLS versions 1.0 and 1.1
      --json[=true|false]                         the output format will be in json format
      --local[=true|false]                        allows communicating with the server through a unix socket
      --quiet[=true|false]                        prevent wsctl to generate output for the commands
      --strict[=true|false]                       will only run commands if the wsctl version matches the server one
      --suppress-warnings[=true|false]            disables printing warning messages

SEE ALSO
~~~~~~~~

* `wsctl compliance-export <wsctl_compliance-export.rst>`_ 	 - Management of compliance exports

