.. _wsctl_compliance-export_download:

wsctl compliance-export download
--------------------------------

Download compliance export file

Synopsis
~~~~~~~~


Download compliance export file

::

  wsctl compliance-export download [complianceExportJobID] [output filepath (optional)] [flags]

Examples
~~~~~~~~

::

  compliance-export download o98rj3ur83dp5dppfyk5yk6osy

Options
~~~~~~~

::

  -h, --help[=true|false]   help for download
      --num-retries int     Number of retries if the download fails (default 5)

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

