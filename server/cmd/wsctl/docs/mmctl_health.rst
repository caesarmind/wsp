.. _wsctl_health:

wsctl health
------------

Inspect workspace health findings

Synopsis
~~~~~~~~


Inspect workspace health findings

Options
~~~~~~~

::

  -h, --help[=true|false]   help for health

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
* `wsctl health check <wsctl_health_check.rst>`_ 	 - Report current health findings
* `wsctl health export <wsctl_health_export.rst>`_ 	 - Export health findings as an HTML or Markdown report
* `wsctl health run <wsctl_health_run.rst>`_ 	 - Run the health check now and report its findings

