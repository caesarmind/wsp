.. _wsctl_extract_run:

wsctl extract run
-----------------

Start a content extraction job.

Synopsis
~~~~~~~~


Start a content extraction job.

::

  wsctl extract run [flags]

Examples
~~~~~~~~

::

    extract run

Options
~~~~~~~

::

      --from int            The timestamp of the earliest file to extract, expressed in seconds since the unix epoch.
  -h, --help[=true|false]   help for run
      --to int              The timestamp of the latest file to extract, expressed in seconds since the unix epoch. Defaults to the current time.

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

* `wsctl extract <wsctl_extract.rst>`_ 	 - Management of content extraction job.

