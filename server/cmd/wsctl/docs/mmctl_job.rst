.. _wsctl_job:

wsctl job
---------

Management of jobs

Synopsis
~~~~~~~~


Management of jobs

Options
~~~~~~~

::

  -h, --help[=true|false]   help for job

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

* `wsctl <wsctl.rst>`_ 	 - Remote client for the Open Source, self-hosted Slack-alternative
* `wsctl job cancel <wsctl_job_cancel.rst>`_ 	 - Cancel a job
* `wsctl job create <wsctl_job_create.rst>`_ 	 - Create a new job
* `wsctl job list <wsctl_job_list.rst>`_ 	 - List the latest jobs
* `wsctl job show <wsctl_job_show.rst>`_ 	 - Show a job
* `wsctl job update <wsctl_job_update.rst>`_ 	 - Update the status of a job

