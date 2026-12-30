.. _wsctl_export_job_list:

wsctl export job list
---------------------

List export jobs

Synopsis
~~~~~~~~


List export jobs

::

  wsctl export job list [flags]

Examples
~~~~~~~~

::

    export job list

Options
~~~~~~~

::

      --all[=true|false]    Fetch all export jobs. --page flag will be ignore if provided
  -h, --help[=true|false]   help for list
      --page int            Page number to fetch for the list of export jobs
      --per-page int        Number of export jobs to be fetched (default 200)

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

* `wsctl export job <wsctl_export_job.rst>`_ 	 - List, show and cancel export jobs

